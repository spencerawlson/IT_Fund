# Original Visual Lab hardware

The PDF and contact sheet supplied by the project owner establish the inventory and visual direction. The meshes are authored here without imported product geometry, logos or photographs.

Run Blender in background mode and pass an output directory after `--`. With no device argument it builds all twelve entries. `--views front rear top internal exploded isometric operational fault` creates applicable PNGs from the same scene and inspection scale. `--size 2400` sets output width. GLB geometry uses metres and named component roots. The JSON sidecar identifies those roots, exploded offsets in glTF coordinates, and indicator state bindings. The simulator can bind those IDs when it adopts the asset.

## Engineering references

Measurements define representative generic equipment. They are not promises of compatibility with any specific manufacturer part. Training internals are simplified assemblies.

| Device | Mechanical and interface basis |
|---|---|
| ATX motherboard | 244 × 305 mm board, with four DIMM positions, PCIe, processor socket and ATX power. [ATX specification](https://staffdroid.ru/wp-content/uploads/2025/05/atx2_2.pdf#page=9) |
| Switch | 445 × 288 × 44 mm body, two banks of 24 RJ45 and four SFP uplinks. [48-port hardware guide](https://www.cisco.com/c/en/us/td/docs/switches/lan/catalyst9200/hardware/install/b-c9200-hig.pdf#page=77) |
| 42U cabinet | 600 × 1070 × 1991 mm envelope, 42 increments at 44.45 mm with three rack-hole positions per U. [Rack specification](https://www.se.com/us/en/product/AR3100/apc-netshelter-sx-server-rack-enclosure-42u-black-1991h-x-600w-x-1070d-mm-taa/) |
| Rack server | 434 × 772 × 86.8 mm training chassis, eight front sleds and redundant hot-swap power. Body depth is a representative chassis choice. [2U server specifications](https://i.dell.com/sites/csdocuments/Product_Docs/en/poweredge-r760-spec-sheet.pdf#page=2) |
| UPS | 432 × 457 × 86 mm body, eight IEC C13 output positions and removable battery cartridge. [2U UPS datasheet](https://download.se.com/files?p_EnDocType=Product+Data+Sheet&p_Reference=SMT1500RMI2U_DATASHEET) |
| Patch panel | 482.6 mm mounting width, 2U allocation, 48 passive RJ45 in banks of six and matching rear IDC groups. 35 mm carrier depth is a training-model choice. [Patch panel datasheet](https://downloads.trendnet.com/TC-P48C6_v2/datasheet/EN_datasheet_TC-P48C6_%28v2.0R%29.pdf) |
| Router | 438.15 × 438.15 × 44.45 mm chassis envelope. Generic WAN/LAN/console and fiber layout. [Enterprise router mechanical data](https://www.cisco.com/c/en/us/products/collateral/routers/4000-series-integrated-services-routers-isr/data_sheet-c78-732542.html) |
| Access point | 197 mm diameter and 35 mm nominal height, underside RJ45 PoE and separate mounting bracket. [Access point datasheet](https://dl.ui.com/ds/u6-pro_ds.pdf#page=2) |
| Firewall | 432 × 254 × 44 mm chassis and a dedicated management, HA, DMZ, WAN and LAN arrangement. [Appliance interface reference](https://docs.fortinet.com/document/fortigate/7.0.8/hardware-acceleration/47902/fortigate-100f-and-101f-fast-path-architecture) |
| NAS | 432 × 407.5 × 88 mm training body with 19-inch rack ears and eight bays. [Eight-bay NAS reference](https://www.synology.com/en-us/products/RS1221%2B) |
| Load balancer | 442 × 571.5 × 43.7 mm body with six fiber positions, display, and management, console and failover ports. [Appliance platform guide](https://techdocs.f5.com/en-us/hw-platforms/platform-guide-i2000i4000-series/title--platform-specifications.html) |
| Cable | Generic coiled copper patch lead. The displayed dimensions describe the coil envelope, not the uncoiled length. |
