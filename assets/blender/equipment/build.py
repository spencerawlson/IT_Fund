"""Generate original Visual Lab models with Blender: blender -b -t 6 -P build.py -- OUTPUT [DEVICE]."""
import argparse
import json
import math
import sys
from pathlib import Path

import bpy
from mathutils import Vector

parser = argparse.ArgumentParser()
parser.add_argument('output', type=Path)
parser.add_argument('device', nargs='?')
parser.add_argument('--views', nargs='+', default=['isometric'])
parser.add_argument('--size', type=int, default=1200)
parser.add_argument('--engine', choices=['CYCLES','BLENDER_EEVEE'], default='BLENDER_EEVEE')
parser.add_argument('--renders-only', action='store_true')
parser.add_argument('--models-only', action='store_true')
parser.add_argument('--prioritize-isometric', action='store_true')
args = parser.parse_args(sys.argv[sys.argv.index('--') + 1:])
args.output.mkdir(parents=True, exist_ok=True)

# Width, depth and height in millimetres, excluding protruding connectors
# and rack ears unless the listed width is already the mounting width.
SPECS = {
    'motherboard': (244, 305, 22),
    'switch': (445, 288, 44),
    'server-rack': (600, 1070, 1991),
    'rack-server': (434, 772, 86.8),
    'ups': (432, 457, 86),
    'patch-panel': (482.6, 35, 88.9),
    'router': (438.15, 438.15, 44.45),
    'access-point': (197, 197, 35),
    'firewall': (432, 254, 44),
    'nas': (432, 407.5, 88),
    'load-balancer': (442, 571.5, 43.7),
    'ethernet-cable': (156, 130, 20),
}
M = {}
parts = {}
moving = {}
indicators = {}


def material(name, rgb, metallic=0, roughness=.45, emission=0):
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*rgb, 1)
    mat.use_nodes = True
    shader = mat.node_tree.nodes.get('Principled BSDF')
    shader.inputs['Base Color'].default_value = (*rgb, 1)
    shader.inputs['Metallic'].default_value = metallic
    shader.inputs['Roughness'].default_value = roughness
    shader.inputs['Emission Color'].default_value = (*rgb, 1)
    shader.inputs['Emission Strength'].default_value = emission
    return mat


def palette():
    for name,rgb,metal,rough,emit in [
        ('Graphite',(.075,.085,.095),.58,.38,0),
        ('Brushed metal',(.27,.29,.32),.86,.32,0),
        ('Plastic',(.016,.020,.024),.12,.5,0),
        ('Cavity',(.005,.006,.008),0,.75,0),
        ('Board',(.012,.025,.023),.14,.56,0),
        ('Orange',(.84,.18,.025),.08,.38,0),
        ('Gold',(.71,.4,.11),.78,.31,0),
        ('Ink',(.86,.87,.84),0,.65,0),
        ('Screen',(.023,.19,.34),.25,.27,.45),
        ('Green',(.035,.72,.25),0,.28,1.8),
        ('Amber',(.95,.20,.02),0,.28,1.8),
        ('Off',(.025,.037,.032),0,.35,0),
        ('Safety white',(.87,.89,.88),0,.47,0),
    ]:
        M[name] = material(name,rgb,metal,rough,emit)


def part(name, shift=None):
    obj = bpy.data.objects.new(name, None)
    bpy.context.collection.objects.link(obj)
    obj['component_id'] = name
    parts[name] = obj
    if shift is not None:
        moving[name] = shift
    return obj


def shape(name, at, size, mat, parent, radius=.8, sides=None):
    sx, sy, sz = (value / 2000 for value in size)
    if sides:
        ring = [(sx*math.cos(i*math.tau/sides),sy*math.sin(i*math.tau/sides)) for i in range(sides)]
        verts = [(x,y,z) for z in (-sz,sz) for x,y in ring]
        faces = [tuple(reversed(range(sides))),tuple(range(sides,2*sides))]
        faces.extend((i,(i+1)%sides,(i+1)%sides+sides,i+sides) for i in range(sides))
    else:
        verts = [(x,y,z) for z in (-sz,sz) for x,y in [(-sx,-sy),(sx,-sy),(sx,sy),(-sx,sy)]]
        faces = [(3,2,1,0),(4,5,6,7),(0,1,5,4),(1,2,6,5),(2,3,7,6),(3,0,4,7)]
    mesh = bpy.data.meshes.new(name)
    mesh.from_pydata(verts, [], faces)
    mesh.update()
    obj = bpy.data.objects.new(name,mesh)
    bpy.context.collection.objects.link(obj)
    obj.parent = parent
    obj.location = [value/1000 for value in at]
    obj.data.materials.append(M[mat])
    if radius:
        bevel = obj.modifiers.new('Machined edge', 'BEVEL')
        bevel.width = radius/1000
        bevel.segments = 2
        obj.modifiers.new('Weighted normals', 'WEIGHTED_NORMAL')
    return obj


def label(text, x, y, z, parent, size=5, rear=False, top=False):
    curve = bpy.data.curves.new('Silkscreen', 'FONT')
    curve.body = text
    curve.size = size/1000
    curve.align_x = 'CENTER'
    curve.align_y = 'CENTER'
    obj = bpy.data.objects.new('Label ' + text, curve)
    bpy.context.collection.objects.link(obj)
    obj.parent = parent
    obj.location = (x/1000,y/1000,z/1000)
    obj.rotation_euler = (0,0,0) if top else (math.pi/2,0,math.pi if rear else 0)
    curve.materials.append(M['Ink'])



def lamp(name, at, parent, alternate='Amber', normal='Green'):
    obj = shape(name, at, (3,2,2), normal, parent, .45)
    obj['indicator_id'] = name
    indicators[name] = (obj, normal, alternate)


def jack(name, x, y, z, socket='RJ45', rear=False, printed=None, finish='Brushed metal'):
    node = part(name)
    sign = -1 if rear else 1
    w,h = (14,11) if socket == 'RJ45' else (14,7) if socket == 'SFP' else (13,5)
    for side in (-1,1):
        shape('Socket side', (x+side*(w/2-1),y,z), (2,7,h),finish,node,.3)
        shape('Socket lip', (x,y,z+side*(h/2-1)), (w-3,7,2),finish,node,.3)
    shape('Recessed throat',(x,y+sign*4,z),(w-3,1,h-3),'Cavity',node,.12)
    if socket == 'RJ45':
        for pin in range(8):
            shape('Contact '+str(pin+1),(x+(pin-3.5)*.95,y+sign*1.4,z+2.9),(.45,4,.55),'Gold',node,.06)
    if printed:
        label(printed,x,y-sign*4,z-h/2-3,node,3.6,rear)
    return node


def enclosure(w,d,h,rack=True, cover=True):
    root = part('chassis')
    shape('Bottom pan',(0,0,2),(w,d,4),'Graphite',root,1)
    for side in (-1,1):
        shape('Side wall',(side*(w/2-1.4),0,h/2),(2.8,d,h-5),'Graphite',root,.7)
        if rack:
            ear = part('mounting-ear-'+('left' if side < 0 else 'right'))
            x = side*(w/2+(482.6-w)/4)
            for z in (7,h-7):
                shape('Rack screw boss',(x,-d/2+1,z),((482.6-w)/2,3,10),'Graphite',ear,.7)
                shape('Rack attachment recess',(x,-d/2-1,z),(5,1,5),'Cavity',ear,.35)
            shape('Rack ear web',(x,-d/2+1,h/2),((482.6-w)/2,3,h-14),'Graphite',ear,.7)
    if cover:
        lid = part('service-cover',(0,0,h+40))
        shape('Top cover',(0,0,h-1.4),(w,d,2.8),'Graphite',lid,.8)
        for x in (-w*.42,w*.42):
            for y in (-d*.39,d*.39):
                shape('Cover screw',(x,y,h-.5),(3,3,1),'Brushed metal',lid,.15,16)
    return root


def fan(name,x,y,z,diameter):
    root = part(name)
    shape('Fan shroud',(x,y,z),(diameter,6,diameter),'Plastic',root,.7)
    rotor = shape('Fan rotor',(x,y-3.5,z),(diameter*.72,diameter*.72,1.2),'Graphite',root,.2,24)
    rotor.rotation_euler.x = math.pi/2
    for n in range(9):
        shape('Guard grille',(x,y-4.5,z+(n-4)*diameter*.08),(diameter*.84,.8,.85),'Brushed metal',root,.12)


def board(name,x,y,z,w,d, removable=False):
    root=part(name,(0,0,42) if removable else None)
    shape('Laminate',(x,y,z),(w,d,1.6),'Board',root,.3)
    for i in range(12):
        px=x-w*.42+i*w*.075
        shape('Controller '+str(i+1),(px,y+(i%3-1)*d*.22,z+2),(w*.046,w*.046,2.7),'Plastic',root,.25)
        for line in (-1,1):
            shape('Pin bank',(px+line*w*.026,y+(i%3-1)*d*.22,z+1.1),(w*.012,w*.045,.8),'Gold',root,.08)
    return root


def power_module(index,x,y,z,width,depth,height):
    root=part('psu-'+str(index),(0,110,0))
    shape('Power supply cassette',(x,y-depth/2,z),(width,depth,height),'Brushed metal',root,1)
    shape('Rear face',(x,y,z),(width,4,height),'Graphite',root,.8)
    shape('IEC inlet recess',(x-9,y+2.5,z),(20,2,12),'Cavity',root,.8)
    for k in range(3):
        shape('IEC contact',(x-14+k*5,y+3,z),(1.2,1,4),'Brushed metal',root,.2)
    shape('Release tab',(x+width*.30,y+3,z),(7,5,15),'Orange',root,.8)
    lamp('psu-'+str(index)+'-status',(x+8,y+3,z+height*.30),root,'Off')


def panel():
    w,d,h=SPECS['patch-panel']
    root=enclosure(447,d,h)
    # Jack banks are solid carriers with individual, recessed ports in front.
    shape('Passive steel carrier',(0,-d/2+5,h/2),(447,5,h-3),'Graphite',root,.9)
    for row in range(2):
        for bank in range(4):
            x=(bank*6+2.5-11.5)*17.45+(bank-1.5)*2
            z=65-row*43
            for side in (-1,1):
                shape('Bank rail',(x,-d/2-1,z+side*8),(105,3,2.6),'Plastic',root,.45)
                shape('Bank end',(x+side*52,-d/2-1,z),(2.6,3,18),'Plastic',root,.45)
    for index in range(48):
        row,column=divmod(index,24)
        x=(column-11.5)*17.45+(column//6-1.5)*2
        z=65-row*43
        node=jack(f'port-{index+1:02}',x,-d/2-2,z,printed=str(index+1),finish='Plastic')
        shape('Write-on label',(x,-d/2-4,z+12),(15,1,4),'Safety white',node,.2)
        rear=part(f'termination-{index+1:02}')
        shape('110 termination housing',(x,d/2-5,z),(13,14,13),'Safety white',rear,.6)
        for pin in range(8):
            shape('IDC contact '+str(pin+1),(x+(pin%4-1.5)*2.7,d/2+2,z+(pin//4-.5)*4),(1,3,2),'Brushed metal',rear,.1)
    board('passive-termination-carrier',0,0,43,425,21,True)


def appliance(device):
    w,d,h=SPECS[device]
    root=enclosure(w,d,h)
    shape('Recessed front wall',(0,-d/2+5,h/2),(w-2,3,h-3),'Graphite',root,1)
    shape('Accent',(6-w/2,-d/2-.2,h/2),(2,1,h*.67),'Orange',root,.3)
    board('main-board',0,15,7,w*.76,d*.62,True)
    if device=='switch':
        for i in range(48):
            row,col=divmod(i,24)
            x=(col-11.5)*16-18
            node=jack(f'ethernet-{i+1:02}',x,-d/2-1,30-row*18,printed=str(i+1))
            lamp(f'link-{i+1:02}',(x+5,-d/2-4,35-row*18),node,'Off')
        for i in range(4):
            jack(f'uplink-{i+1}',190+(i%2)*16,-d/2-1,29-(i//2)*17,'SFP')
    elif device in ('router','firewall','load-balancer'):
        layout={
            'router':[('console','RJ45'),('management','RJ45'),('wan-1','RJ45'),('wan-2','RJ45'),('lan','RJ45'),('fiber-1','SFP'),('fiber-2','SFP')],
            'firewall':[(n,'RJ45') for n in ['MGMT','HA1','HA2','DMZ','WAN1','WAN2',*[f'LAN{i}' for i in range(1,13)]]] + [(f'fiber-{i}','SFP') for i in range(1,5)],
            'load-balancer':[(n,'RJ45') for n in ['MGMT','Console','Failover']]+[(f'SFP {i}','SFP') for i in range(1,7)],
        }[device]
        cols=12 if device=='firewall' else len(layout)
        for i,(name,kind) in enumerate(layout):
            row,col=divmod(i,cols)
            x=-w*.40+col*(w*.65/cols)
            node=jack(name,x,-d/2-1,h*.59-row*18,kind,printed=name if len(name)<9 else None)
            lamp(name+'-link',(x+5,-d/2-4,h*.59+7-row*18),node,'Off')
        if device=='load-balancer':
            shape('Display bezel',(w*.30,-d/2,h/2),(87,8,29),'Plastic',root,1.8)
            shape('LCD',(w*.30,-d/2-4.2,h/2),(70,1,18),'Screen',root,1)
        lamp('system-status',(w*.43,-d/2-2,h*.65),root)
    elif device in ('rack-server','nas'):
        for i in range(8):
            x=(i%4-1.5)*96
            z=h*.73-(i//4)*h*.46
            node=part(f'drive-bay-{i+1}',(0,-(i%4+1)*27-85,0))
            shape('Drive sled',(x,-d/2+36,z),(91,77,h*.40),'Brushed metal',node,1)
            shape('Tray face',(x,-d/2-3,z),(91,9,h*.40),'Plastic',node,1.5)
            for vent in range(12):
                shape('Tray vent',(x-37+vent*5.6,-d/2-8,z),(2,1,h*.23),'Graphite',node,.3)
            shape('Release latch',(x+39,-d/2-8,z),(6,3,h*.27),'Orange',node,.8)
            lamp(f'drive-{i+1}-status',(x+27,-d/2-8,z+h*.13),node)
            label(str(i+1),x-37,-d/2-8.8,z+h*.13,node,4)
        board('drive-backplane',0,-d/2+93,12,w*.90,27,True)
        jack('management-rj45',-115,d/2+1,56,rear=True,printed='MGMT')
        for i in range(4):
            jack(f'network-{i+1}',-78+i*20,d/2+1,58,rear=True,printed=str(i+1))
        for i in range(4):
            fan(f'fan-{i+1}',(i-1.5)*61,-d*.05,h*.47,49)
        if device=='rack-server':
            for index,x in enumerate((-95,55),1):
                cpu=part(f'cpu-{index}-heatsink',(0,0,75))
                shape('Heatsink base',(x,d*.16,24),(62,58,7),'Brushed metal',cpu,1)
                for fin in range(12):
                    shape('Cooling fin',(x+(fin-5.5)*4.7,d*.16,39),(1.5,54,26),'Brushed metal',cpu,.3)
                memory=part(f'cpu-{index}-memory-bank',(0,0,62))
                for slot in range(8):
                    dx=x+(-1 if slot<4 else 1)*(40+slot%4*7)
                    shape(f'Memory channel {slot+1}',(dx,d*.16,20),(4,104,24),'Board',memory,.3)
    else:
        for i in range(11):
            shape('Intake grille slat',(-71,-d/2-1,13+i*5.5),(245,4,2.8),'Cavity',root,.35)
        shape('UPS LCD',(124,-d/2-2,52),(73,5,30),'Screen',root,1.5)
        for i in range(4):
            shape('Control button',(98+i*16,-d/2-3,26),(7,4,7),'Brushed metal',root,.7)
        for i in range(8):
            node=part('battery-backed-outlet-'+str(i+1))
            x=-150+(i%4)*43
            z=25+(i//4)*30
            shape('IEC C13 outlet',(x,d/2,z),(24,6,16),'Plastic',node,1)
            for hole in range(3):
                shape('Socket opening',(x+(hole-1)*5,d/2+3.1,z),(2,1,4),'Cavity',node,.1)
        battery=part('battery-cartridge',(0,-130,32))
        for i in range(4):
            shape('Battery block '+str(i+1),(-124+i*69,-47,33),(57,100,56),'Plastic',battery,2)
        lamp('supply-status',(180,-d/2-2,50),root)
        return
    count=1 if device in ('router','load-balancer') else 2
    for i in range(count):
        power_module(i+1,w/2-40-i*68,d/2,h/2,61, min(170,d*.34),h*.74)

def motherboard():
    root=board('atx-pcb',0,0,2,244,305)
    for x in (-112,0,112):
        for y in (-142,0,142):
            shape('Mounting ring',(x,y,3),(7,7,.45),'Gold',root,.1,20)
            shape('Mounting aperture',(x,y,3.25),(3.5,3.5,.3),'Cavity',root,.1,20)
    socket=part('cpu-socket')
    shape('Socket frame',(-31,41,5),(49,53,5),'Brushed metal',socket,1.2)
    shape('Socket carrier',(-31,41,8),(39,43,1.5),'Plastic',socket,.6)
    cpu=part('processor',(0,0,23))
    shape('Processor package',(-31,41,9),(41,45,2.2),'Board',cpu,1)
    shape('Integrated heat spreader',(-31,41,11),(36,40,2.5),'Brushed metal',cpu,1.8)
    for i,key in enumerate(['A1','A2','B1','B2']):
        x=21+i*12
        rail=part('dimm-'+key)
        shape('DIMM channel',(x,38,5),(6,134,4),'Plastic',rail,.45)
        shape('Contact bed',(x,38,7.2),(1.1,125,.5),'Gold',rail,.1)
        shape('Polarizing key',(x,26,7.2),(4,2,2),'Plastic',rail,.25)
        for y in (-29,105):
            shape('Retention latch',(x,y,7),(6,7,7),'Orange',rail,.65)
        label(key,x,-36,3.1,root,5,top=True)
    for i,y in enumerate((-22,-68,-112)):
        connector=part(f'pcie-slot-{i+1}')
        length=88 if i!=1 else 25
        shape('PCIe connector',(-66+length/2,y,6),(length,8,6),'Plastic',connector,.65)
        shape('Contact channel',(-66+length/2,y,9.1),(length-6,1.3,.4),'Gold',connector,.1)
        shape('Slot key',(-55,y,9),(2,6,1),'Plastic',connector,.2)
    for i in range(8):
        shape('VRM choke',(-71,14+i*11,7),(9,8,7),'Graphite',root,.75)
        shape('Solid capacitor',(-84,14+i*11,7),(6,6,7),'Brushed metal',root,.4,24)
    for i in range(6):
        shape('Rear I/O can',(-112,25+i*17,9),(16,14,14),'Brushed metal',root,1)
    power=part('atx-24-pin')
    shape('ATX connector body',(102,45,8),(12,55,11),'Plastic',power,.65)
    for i in range(24):
        shape('Power terminal',(100+(i%2)*4,20+(i//2)*4.4,13.8),(2.7,2.7,.55),'Gold',power,.2)
    for i in range(10):
        shape('Chipset cooling fin',(65+i*4,-78,6),(1.6,39,7),'Graphite',root,.35)
    components=part('surface-mounted-components')
    for row,y in enumerate(range(-132,114,7)):
        for col,x in enumerate(range(-102,103,7)):
            if (row*17+col*11)%9 not in (0,1,4): continue
            if (-59<x<-6 and 13<y<71) or (17<x<65 and -34<y<110): continue
            if (y in range(-26,-15) or y in range(-73,-61) or y in range(-117,-106)) and x < 26: continue
            shape('SMD body',(x,y,3.4),(2.6,1.2,1.1),'Plastic',components,.13)
            for side in (-1,1):
                shape('SMD end cap',(x+side*1.5,y,3.38),(.65,1.25,.8),'Brushed metal',components,.09)
    for index in range(4):
        sata=part(f'sata-{index+1}')
        y=-45-index*13
        shape('SATA keyed socket',(114,y,6),(13,9,7),'Plastic',sata,.5)
        shape('SATA key recess',(121,y,6),(1.2,6,3),'Cavity',sata,.2)
        shape('SATA contact tongue',(121.7,y-1,5.3),(.5,4,.8),'Gold',sata,.1)
    for i,y in enumerate((-44,-91)):
        m2=part(f'm2-slot-{i+1}')
        shape('M.2 socket',(-58,y,5),(8,22,5),'Plastic',m2,.45)
        shape('M.2 connector tongue',(-53.5,y,6),(1,17,.7),'Gold',m2,.15)
        shape('M.2 standoff',(20,y,4),(4,4,4),'Brushed metal',m2,.3,16)
    rtc=part('rtc-battery',(0,0,12))
    shape('Coin cell holder',(54,-117,4),(23,23,4),'Plastic',rtc,.6,32)
    shape('Coin cell',(54,-117,6.7),(20,20,2),'Brushed metal',rtc,.55,40)
    label('CR2032',54,-117,7.8,rtc,2.4,top=True)
    lamp('dram-diagnostic',(103,-28,4),root,normal='Off')


def access_point():
    base=part('radio-base')
    shape('Graphite mounting ring',(0,0,7),(197,197,13),'Graphite',base,3,96)
    antenna=board('antenna-board',0,0,13,100,102,True)
    for x,y in [(-57,0),(57,0),(0,-57),(0,57)]:
        shape('Antenna element',(x,y,14),(20,20,1.5),'Gold',antenna,.3)
    lid=part('radome',(0,0,43))
    shape('RF-transparent cover',(0,0,23),(195,195,24),'Safety white',lid,5,96)
    ring=shape('Status ring',(0,0,35),(71,71,1),'Screen',lid,.4,96)
    ring['indicator_id']='ap-status'
    indicators['ap-status']=(ring,'Screen','Amber')
    shape('Diffuser center',(0,0,35.7),(66,66,1),'Safety white',lid,.35,96)
    bracket=part('ceiling-bracket',(0,0,-33))
    shape('Ceiling bracket',(0,0,1.8),(106,106,3.6),'Graphite',bracket,.8,48)
    connector=part('poe-rj45')
    shape('PoE socket body',(0,-67,2.9),(17,20,6),'Brushed metal',connector,.5)
    shape('PoE socket opening',(0,-67,-.3),(13,12,1),'Cavity',connector,.3)
    for i in range(8):
        shape('PoE contact '+str(i+1),((i-3.5)*1.1,-69,-.9),(.5,4,.3),'Gold',connector,.08)


def rack():
    w,d,h=SPECS['server-rack']
    root=part('rack-frame')
    for x in (-279,279):
        for y in (-513,513):
            shape('Structural upright',(x,y,h/2),(36,35,h-12),'Graphite',root,2)
    for z in (22,h-12):
        shape('Structural cap',(0,0,z),(w,d,24),'Graphite',root,2)
    for x in (-296,296):
        wall=part('side-panel-'+str(x),(155 if x>0 else -155,0,0))
        shape('Removable sheet',(x,0,h/2),(7,d-48,h-54),'Graphite',wall,1.8)
    for x in (-233,233):
        for y in (-423,423):
            rail=part(f'rail-{x}-{y}')
            shape('Mounting flange',(x,y,56+42*44.45/2),(24,4,42*44.45),'Brushed metal',rail,.5)
            for u in range(42):
                z=56+(u+.5)*44.45
                for offset in (-15.875,0,15.875):
                    shape('Cage nut opening',(x,y-2.5,z+offset),(8,1,8),'Cavity',rail,.35)
                if y < 0 and x < 0:
                    label(str(u+1),x-10,y-3,z,rail,5)
    for y,name in [(-533,'front-door'),(533,'rear-door')]:
        door=part(name,(0,-190 if y<0 else 190,0))
        for x in (-258,258):
            shape('Door stile',(x,y,1000),(33,15,1880),'Graphite',door,2)
        for z in (73,1935):
            shape('Door rail',(0,y,z),(525,15,37),'Graphite',door,2)
        for i in range(1,68):
            shape('Vent slat',(0,y,78+i*27),(480,5,10),'Graphite',door,.3)
        shape('Door handle',(249,y-7,1032),(10,18,128),'Orange',door,2)
    for i,x in enumerate((-255,255)):
        pdu=part(f'pdu-{i+1}')
        shape('Vertical distribution strip',(x,460,1020),(31,40,1480),'Plastic',pdu,1)
        for n in range(12):
            z=365+n*108
            shape('IEC outlet',(x,435,z),(20,8,16),'Graphite',pdu,.5)
            shape('Recess',(x,430,z),(13,2,8),'Cavity',pdu,.3)
        lamp(f'pdu-{i+1}-status',(x,434,1710),pdu,'Off')


def cable():
    root=part('jacket')
    curve=bpy.data.curves.new('Cable centerline','CURVE')
    curve.dimensions='3D'
    curve.bevel_depth=.0028
    curve.bevel_resolution=5
    points=[]
    for i in range(221):
        t=i/220
        a=t*math.tau*3.35
        radius=.047+t*.012
        points.append(Vector((math.cos(a)*radius,math.sin(a)*radius,.004+t*.012)))
    line=curve.splines.new('POLY')
    line.points.add(len(points)-1)
    for point, pos in zip(line.points,points):
        point.co=(*pos,1)
    obj=bpy.data.objects.new('Orange cable jacket',curve)
    bpy.context.collection.objects.link(obj)
    obj.parent=root
    curve.materials.append(M['Orange'])
    bpy.context.view_layer.objects.active=obj
    bpy.ops.object.select_all(action='DESELECT')
    obj.select_set(True)
    bpy.ops.object.convert(target='MESH')
    plugmat=material('Translucent connector',(.57,.64,.64),.1,.19)
    plugmat.node_tree.nodes.get('Principled BSDF').inputs['Transmission Weight'].default_value=.48
    M['Translucent connector']=plugmat
    for i,(a,b) in enumerate(((points[0],points[1]),(points[-1],points[-2]))):
        node=part(f'rj45-plug-{i+1}')
        node.location=a
        delta=a-b
        node.rotation_euler.z=math.atan2(-delta.x,delta.y)
        shape('Cable strain relief',(0,5,0),(10,12,8),'Orange',node,1.2)
        shape('Clear plug body',(0,19,0),(12,16,8),'Translucent connector',node,.8)
        shape('Locking tab',(0,17,5),(7,11,1.7),'Translucent connector',node,.4)
        for j in range(8):
            shape('Gold contact '+str(j+1),((j-3.5)*1.05,24,4),(.55,5,.7),'Gold',node,.12)


BUILDERS={'motherboard':motherboard,'patch-panel':panel,'access-point':access_point,'server-rack':rack,'ethernet-cable':cable}


def apply_view(view):
    for name,offset in moving.items():
        node=parts[name]
        node.location=(0,0,0)
        node.hide_render=False
        if view=='exploded':
            node.location=[v/1000 for v in offset]
        if view=='internal' and (name.endswith('cover') or name in ('radome','service-cover','front-door','rear-door','side-panel-296','side-panel--296')):
            for obj in node.children: obj.hide_render=True
        else:
            for obj in node.children: obj.hide_render=False
    indicator_at_fault = next(iter(indicators), None)
    if 'system-status' in indicators: indicator_at_fault='system-status'
    if 'dram-diagnostic' in indicators: indicator_at_fault='dram-diagnostic'
    if 'drive-1-status' in indicators: indicator_at_fault='drive-1-status'
    for key,(obj,normal,alternate) in indicators.items():
        obj.data.materials[0]=M[alternate if view=='fault' and key==indicator_at_fault else normal]


def scene_studio(span,center):
    studio=bpy.context.scene
    studio.render.engine=args.engine
    studio.cycles.samples=6
    studio.eevee.taa_render_samples=16
    studio.cycles.use_denoising=True
    studio.render.resolution_x=args.size
    studio.render.resolution_y=round(args.size*2/3)
    studio.render.resolution_percentage=100
    studio.view_settings.view_transform='AgX'
    studio.world=bpy.data.worlds.new('Neutral studio')
    studio.world.use_nodes=True
    studio.world.node_tree.nodes.get('Background').inputs['Color'].default_value=(.65,.65,.65,1)
    studio.world.node_tree.nodes.get('Background').inputs['Strength'].default_value=.35
    root=part('studio')
    M['Studio white']=material('Studio white',(.86,.87,.87),0,.86)
    shape('Studio sweep',(0,0,-.7),(span*12,span*12,1),'Studio white',root,0)
    for name,offset,power,size in [
        ('Key',(-.65,-.68,1.15),430,1.15),('Fill',(.88,-.2,.54),155,.8),('Rim',(.15,.7,.85),320,.75),
    ]:
        data=bpy.data.lights.new(name,'AREA')
        data.energy=power*.075*(span/750)**2
        data.size=size*span/1000
        obj=bpy.data.objects.new(name,data)
        bpy.context.collection.objects.link(obj)
        obj.location=center+Vector(offset)*span/1000
        obj.rotation_euler=(center-obj.location).to_track_quat('-Z','Y').to_euler()
    camera=bpy.data.objects.new('Inspection camera',bpy.data.cameras.new('Inspection camera'))
    bpy.context.collection.objects.link(camera)
    camera.data.type='ORTHO'
    camera.data.clip_start=.001
    studio.camera=camera
    return studio,camera


def generate(device):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.context.scene.unit_settings.system='METRIC'
    M.clear()
    parts.clear()
    moving.clear()
    indicators.clear()
    palette()
    if device in BUILDERS: BUILDERS[device]()
    else: appliance(device)
    w,d,h=SPECS[device]
    if not args.renders_only:
        # Convert all lettering together so the exported GLB includes silkscreen.
        lettering=[obj for obj in bpy.context.scene.objects if obj.type=='FONT']
        if lettering:
            for obj in lettering: obj.select_set(True)
            bpy.context.view_layer.objects.active=lettering[0]
            bpy.ops.object.convert(target='MESH')
        bpy.ops.export_scene.gltf(filepath=str(args.output/(device+'.glb')),export_extras=True)
        manifest={
            'device':device,'width_depth_height_mm':[w,d,h],
            'components':list(parts),
            'exploded_offsets_m':{name:[offset[0]/1000,offset[2]/1000,-offset[1]/1000] for name,offset in moving.items()},
            'indicators':{
                key:{'node':obj.name,'normal_material':normal,'fault_material':alt,
                     'fault_base_color_linear':list(M[alt].diffuse_color),
                     'fault_emissive_strength':M[alt].node_tree.nodes.get('Principled BSDF').inputs['Emission Strength'].default_value}
                for key,(obj,normal,alt) in indicators.items()
            },
            'passive':device in ('patch-panel','ethernet-cable'),
        }
        (args.output/(device+'.json')).write_text(json.dumps(manifest,indent=2),encoding='utf-8')
    if args.models_only or not args.views: return
    span=max(w,d,h)
    center=Vector((0,0,h/2000))
    scene,camera=scene_studio(span,center)
    axes={'front':(0,-1,.02),'rear':(0,1,.02),'top':(0,-.001,1),
          'isometric':(.66,-1,.62),'internal':(.20,-.42,1),
          'exploded':(.62,-1,.86),'operational':(.27,-1,.26),'fault':(.27,-1,.26)}
    for view in args.views:
        if (view in ('operational','fault') and not indicators) or (view in ('internal','exploded') and not moving):
            continue
        apply_view(view)
        # Fit the visible assembly, including shifted parts in exploded views.
        bpy.context.view_layer.update()
        underside=device=='access-point' and view=='rear'
        for obj in parts['studio'].children: obj.hide_render=underside
        direction=Vector((.13,.33,-1) if underside else axes[view]).normalized()
        rotation=(-direction).to_track_quat('-Z','Y')
        inverse=rotation.inverted()
        visible=[obj for obj in scene.objects if obj.type in ('MESH','FONT')
                 and not obj.hide_render and obj.parent != parts['studio']]
        projected=[inverse @ (obj.matrix_world @ Vector(corner))
                   for obj in visible for corner in obj.bound_box]
        low=Vector(tuple(min(v[i] for v in projected) for i in range(3)))
        high=Vector(tuple(max(v[i] for v in projected) for i in range(3)))
        focus=rotation @ ((low+high)*.5)
        camera.location=focus+direction*span*.002
        camera.rotation_euler=rotation.to_euler()
        camera.data.ortho_scale=max(high.x-low.x,1.5*(high.y-low.y))*1.18
        scene.render.filepath=str(args.output/f'{device}-{view}.png')
        bpy.ops.render.render(write_still=True)


devices=args.device.split(',') if args.device else list(SPECS)
requested_views=args.views
if args.prioritize_isometric:
    args.views=['isometric']
for device in devices:
    print('Generating',device,flush=True)
    generate(device)
if args.prioritize_isometric:
    args.views=[view for view in requested_views if view!='isometric']
    args.renders_only=True
    for device in devices:
        print('Rendering additional views for',device,flush=True)
        generate(device)
