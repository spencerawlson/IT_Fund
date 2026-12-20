"""Check the exported equipment inventory, semantic nodes and view coverage."""
import argparse
import json
import struct
from pathlib import Path

DEVICES = {
    'motherboard', 'switch', 'server-rack', 'rack-server', 'ups',
    'patch-panel', 'router', 'access-point', 'firewall', 'nas',
    'load-balancer', 'ethernet-cable',
}
COUNTS = {
    'patch-panel': {'port-':48, 'termination-':48},
    'switch': {'ethernet-':48, 'uplink-':4},
    'rack-server': {'drive-bay-':8, 'psu-':2},
    'nas': {'drive-bay-':8, 'psu-':2},
    'ups': {'battery-backed-outlet-':8},
}


def check(condition, message):
    if not condition:
        raise ValueError(message)


def check_model(directory, device, require_renders):
    path = directory / f'{device}.glb'
    blob = path.read_bytes()
    magic, version, total, length, kind = struct.unpack_from('<4sIIII', blob)
    check((magic, version, total, kind) == (b'glTF', 2, len(blob), 0x4E4F534A), f'Invalid GLB header: {device}')
    model = json.loads(blob[20:20+length])
    manifest = json.loads(path.with_suffix('.json').read_text(encoding='utf-8'))
    names = {node['name']: node for node in model['nodes']}
    ids = {node.get('extras',{}).get('component_id') for node in names.values()}
    check(set(manifest['components']) == ids - {None}, f'Component IDs differ: {device}')
    for prefix, expected in COUNTS.get(device, {}).items():
        actual = sum(identifier.startswith(prefix) for identifier in ids - {None})
        check(actual == expected, f'{device}: expected {expected} {prefix} components, found {actual}')
    for identifier, indicator in manifest['indicators'].items():
        node = names[indicator['node']]
        check(node.get('extras',{}).get('indicator_id') == identifier, f'Unmatched indicator: {device}/{identifier}')
    if manifest['passive']:
        check(not manifest['indicators'], f'Passive asset has a simulated lamp: {device}')
    if require_renders:
        views = ['front', 'rear', 'top', 'isometric']
        if manifest['exploded_offsets_m']:
            views.extend(['internal', 'exploded'])
        if manifest['indicators']:
            views.extend(['operational', 'fault'])
        for view in views:
            image = directory / f'{device}-{view}.png'
            with image.open('rb') as file:
                check(file.read(8) == b'\x89PNG\r\n\x1a\n', f'Invalid PNG: {image.name}')
    return len(manifest['components'])


if __name__ == '__main__':
    parser = argparse.ArgumentParser()
    parser.add_argument('directory', type=Path)
    parser.add_argument('--renders', action='store_true')
    args = parser.parse_args()
    check({path.stem for path in args.directory.glob('*.glb')} == DEVICES, 'GLB inventory differs from the equipment brief')
    for device in sorted(DEVICES):
        print(device, check_model(args.directory, device, args.renders), 'component roots')
