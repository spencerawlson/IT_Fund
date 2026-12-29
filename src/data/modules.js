// Legacy library catalogue — PUBLIC data only (paywall leak fix, Dec 2026).
//
// Concept detail bodies, quiz correct/explanation and session answers used
// to ship in this file, so the whole library was readable from the bundle
// with no account. They now live server-side
// (backend/data/library_modules.json) and are served to subscribers by
// GET /content/library-module/{id} (src/lib/content.js getLibraryModule).
// What stays bundled is the catalogue/SEO surface: module titles,
// subtitles, concept terms + summaries, quiz questions + options.
// Do NOT re-add detail/correct/explanation/answer fields here —
// src/data/paywallBundle.test.js fails the build if they return.
export const categoryColors = {
  "Networking": {
    "pill": "bg-blue-500/15 text-blue-700 border-blue-500/30",
    "dot": "#3B82F6",
    "glow": "shadow-blue-500/20"
  },
  "OS": {
    "pill": "bg-teal-500/15 text-teal-700 border-teal-500/30",
    "dot": "#06B6D4",
    "glow": "shadow-teal-500/20"
  },
  "Storage": {
    "pill": "bg-amber-500/15 text-amber-700 border-amber-500/30",
    "dot": "#F59E0B",
    "glow": "shadow-amber-500/20"
  },
  "Hardware": {
    "pill": "bg-purple-500/15 text-purple-700 border-purple-500/30",
    "dot": "#A855F7",
    "glow": "shadow-purple-500/20"
  },
  "Cloud": {
    "pill": "bg-indigo-500/15 text-indigo-700 border-indigo-500/30",
    "dot": "#6366F1",
    "glow": "shadow-indigo-500/20"
  },
  "Security": {
    "pill": "bg-rose-500/15 text-rose-700 border-rose-500/30",
    "dot": "#F43F5E",
    "glow": "shadow-rose-500/20"
  }
};

export const levelColors = {
  "Beginner": {
    "pill": "bg-green-500/15 text-green-700 border-green-500/30",
    "dot": "#22C55E"
  },
  "Intermediate": {
    "pill": "bg-blue-500/15 text-blue-700 border-blue-500/30",
    "dot": "#3B82F6"
  },
  "Advanced": {
    "pill": "bg-amber-500/15 text-amber-700 border-amber-500/30",
    "dot": "#F59E0B"
  },
  "Expert": {
    "pill": "bg-rose-500/15 text-rose-700 border-rose-500/30",
    "dot": "#F43F5E"
  }
};

export const levelOrder = ["Beginner","Intermediate","Advanced","Expert"];

export const modules = [
  {
    "id": "module-2",
    "number": 2,
    "title": "Computer Storage & CPU",
    "subtitle": "Storage units, memory hierarchy, processors, and system architecture",
    "category": "Hardware",
    "level": "Beginner",
    "icon": "Cpu",
    "concepts": [
      {
        "id": "m2-1",
        "term": "Hardware vs Software",
        "summary": "Hardware is the physical parts; software is the instructions that run on them.",
        "category": "Hardware"
      },
      {
        "id": "m2-2",
        "term": "Types of Computers",
        "summary": "From embedded chips and desktops up to mainframes and supercomputers.",
        "category": "Hardware"
      },
      {
        "id": "m2-3",
        "term": "Input, Process, Output",
        "summary": "Every computer takes input, processes it, returns output, and can store the result.",
        "category": "Hardware"
      },
      {
        "id": "m2-4",
        "term": "I/O Ports & Buses",
        "summary": "The physical connectors and internal pathways that move data between parts.",
        "category": "Hardware"
      },
      {
        "id": "m2-5",
        "term": "Storage Units",
        "summary": "The hierarchy of digital data measurement from bits to petabytes.",
        "category": "Storage"
      },
      {
        "id": "m2-6",
        "term": "Memory Hierarchy",
        "summary": "Storage tiers trade speed against capacity and cost.",
        "category": "Hardware"
      },
      {
        "id": "m2-7",
        "term": "Cache Memory",
        "summary": "The fastest memory tier, sitting between the CPU and RAM.",
        "category": "Hardware"
      },
      {
        "id": "m2-8",
        "term": "RAM",
        "summary": "Volatile working memory that holds data the CPU is actively using.",
        "category": "Hardware"
      },
      {
        "id": "m2-9",
        "term": "CPU",
        "summary": "The central processing unit that executes program instructions.",
        "category": "Hardware"
      },
      {
        "id": "m2-10",
        "term": "CPU Components",
        "summary": "Inside the CPU: the control unit, the ALU, registers, and cache.",
        "category": "Hardware"
      },
      {
        "id": "m2-11",
        "term": "CPU Types & Architectures",
        "summary": "Chips are built for different jobs using different instruction sets.",
        "category": "Hardware"
      },
      {
        "id": "m2-12",
        "term": "CPU Cores",
        "summary": "Independent processing units inside a single CPU chip.",
        "category": "Hardware"
      },
      {
        "id": "m2-13",
        "term": "32-bit vs 64-bit",
        "summary": "Determines how much RAM a system can address and use.",
        "category": "Hardware"
      },
      {
        "id": "m2-14",
        "term": "Multiprocessing",
        "summary": "Running multiple processes at the same instant on multiple cores or CPUs.",
        "category": "Hardware"
      },
      {
        "id": "m2-15",
        "term": "Multitasking",
        "summary": "The OS switches between tasks fast enough that they appear simultaneous.",
        "category": "OS"
      },
      {
        "id": "m2-16",
        "term": "Motherboard",
        "summary": "The main circuit board that connects every component together.",
        "category": "Hardware"
      },
      {
        "id": "m2-17",
        "term": "Hard Disk Drive (HDD)",
        "summary": "Magnetic, mechanical storage offering large capacity at low cost.",
        "category": "Storage"
      },
      {
        "id": "m2-18",
        "term": "Hard Disk Components",
        "summary": "Platters, spindle, actuator arm, heads, tracks, sectors, and cylinders.",
        "category": "Storage"
      },
      {
        "id": "m2-19",
        "term": "Solid State Drive (SSD)",
        "summary": "Flash-based storage with no moving parts, fast and shock resistant.",
        "category": "Storage"
      },
      {
        "id": "m2-20",
        "term": "Partitioning & Formatting",
        "summary": "Dividing a disk into logical sections and preparing them with a file system.",
        "category": "Storage"
      }
    ],
    "quiz": [
      {
        "question": "Which of these is system software rather than hardware?",
        "options": [
          "RAM",
          "The operating system",
          "The motherboard",
          "A hard disk"
        ]
      },
      {
        "question": "Which type of computer chains thousands of processors for research workloads?",
        "options": [
          "Desktop",
          "Server",
          "Supercomputer",
          "Embedded system"
        ]
      },
      {
        "question": "A touchscreen is an example of:",
        "options": [
          "Input only",
          "Output only",
          "Both input and output",
          "Storage"
        ]
      },
      {
        "question": "How many bytes are in 1 kilobyte (KB)?",
        "options": [
          "1000",
          "1024",
          "512",
          "2048"
        ]
      },
      {
        "question": "Which memory type is volatile and serves as the working memory for the CPU?",
        "options": [
          "ROM",
          "HDD",
          "RAM",
          "SSD"
        ]
      },
      {
        "question": "Which cache level is the smallest and fastest?",
        "options": [
          "L3",
          "L2",
          "L1",
          "L4"
        ]
      },
      {
        "question": "Which CPU component performs maths and logical comparisons?",
        "options": [
          "Control Unit",
          "ALU",
          "Register",
          "Cache"
        ]
      },
      {
        "question": "Which architecture is known for performance per watt and dominates mobile devices?",
        "options": [
          "x86-64",
          "ARM",
          "MBR",
          "PCIe"
        ]
      },
      {
        "question": "What is the approximate maximum RAM a 32-bit system can address?",
        "options": [
          "8 GB",
          "16 GB",
          "4 GB",
          "2 GB"
        ]
      },
      {
        "question": "On a hard disk, the same track across all platters forms a:",
        "options": [
          "Sector",
          "Cluster",
          "Cylinder",
          "Partition"
        ]
      },
      {
        "question": "Which component connects all computer parts together?",
        "options": [
          "CPU",
          "RAM",
          "Motherboard",
          "Cache"
        ]
      },
      {
        "question": "Executing multiple tasks simultaneously on multiple cores is:",
        "options": [
          "Multitasking",
          "Multiprocessing",
          "Buffering",
          "Caching"
        ]
      }
    ]
  },
  {
    "id": "module-3",
    "number": 3,
    "title": "OS Boot & File Systems",
    "subtitle": "Partition tables, file systems, boot process, and storage management",
    "category": "OS",
    "level": "Beginner",
    "icon": "HardDrive",
    "concepts": [
      {
        "id": "m3-1",
        "term": "Operating System",
        "summary": "The software layer that manages hardware and runs your programs.",
        "category": "OS"
      },
      {
        "id": "m3-2",
        "term": "BIOS vs UEFI",
        "summary": "Firmware that initialises hardware and starts the boot process.",
        "category": "OS"
      },
      {
        "id": "m3-3",
        "term": "Boot Process",
        "summary": "The sequence from pressing power to a usable desktop.",
        "category": "OS"
      },
      {
        "id": "m3-4",
        "term": "Bootloaders",
        "summary": "Small programs that load the operating system kernel.",
        "category": "OS"
      },
      {
        "id": "m3-5",
        "term": "Partition Table",
        "summary": "The structure that records how a disk is divided.",
        "category": "OS"
      },
      {
        "id": "m3-6",
        "term": "MBR",
        "summary": "Legacy partition table held in the first 512 bytes of a disk.",
        "category": "OS"
      },
      {
        "id": "m3-7",
        "term": "GPT",
        "summary": "Modern partition table supporting large disks and many partitions.",
        "category": "OS"
      },
      {
        "id": "m3-8",
        "term": "Primary, Extended & Logical Partitions",
        "summary": "The MBR workaround for its four-partition limit.",
        "category": "OS"
      },
      {
        "id": "m3-9",
        "term": "Formatting",
        "summary": "Writing a file system onto a partition so the OS can store files.",
        "category": "OS"
      },
      {
        "id": "m3-10",
        "term": "NTFS",
        "summary": "The default Windows file system, with permissions and journaling.",
        "category": "OS"
      },
      {
        "id": "m3-11",
        "term": "ext4",
        "summary": "The default journaled file system on most Linux distributions.",
        "category": "OS"
      },
      {
        "id": "m3-12",
        "term": "FAT32",
        "summary": "An older file system that is universally readable but limited.",
        "category": "OS"
      },
      {
        "id": "m3-13",
        "term": "exFAT",
        "summary": "Cross-platform flash file system without the 4 GB file limit.",
        "category": "OS"
      },
      {
        "id": "m3-14",
        "term": "File Names & Extensions",
        "summary": "The name identifies a file; the extension signals its type.",
        "category": "OS"
      },
      {
        "id": "m3-15",
        "term": "File Paths",
        "summary": "The address that locates a file within the file system.",
        "category": "OS"
      },
      {
        "id": "m3-16",
        "term": "Defragmentation",
        "summary": "Reorganising scattered file fragments on an HDD for faster reads.",
        "category": "Storage"
      },
      {
        "id": "m3-17",
        "term": "Bad Sectors",
        "summary": "Damaged disk areas that can no longer hold data reliably.",
        "category": "Storage"
      },
      {
        "id": "m3-18",
        "term": "Buffering & Caching",
        "summary": "Two techniques for hiding the speed gap between components.",
        "category": "OS"
      }
    ],
    "quiz": [
      {
        "question": "Which software layer manages hardware, memory, and running programs?",
        "options": [
          "The bootloader",
          "The operating system",
          "The BIOS",
          "The file system"
        ]
      },
      {
        "question": "Which firmware replaced BIOS with a GUI, GPT support, and Secure Boot?",
        "options": [
          "GRUB",
          "UEFI",
          "NTLDR",
          "POST"
        ]
      },
      {
        "question": "What is the first step of the boot process?",
        "options": [
          "Load kernel",
          "POST",
          "Run bootloader",
          "Login screen"
        ]
      },
      {
        "question": "Which bootloader is standard on Linux systems?",
        "options": [
          "NTLDR",
          "BOOTMGR",
          "GRUB",
          "BIOS"
        ]
      },
      {
        "question": "Which partition table supports disks larger than 2 TB?",
        "options": [
          "MBR",
          "GPT",
          "APM",
          "FAT32"
        ]
      },
      {
        "question": "How many primary partitions does MBR allow?",
        "options": [
          "2",
          "4",
          "8",
          "128"
        ]
      },
      {
        "question": "An extended partition is used to:",
        "options": [
          "Boot the system",
          "Hold multiple logical partitions",
          "Store the BIOS",
          "Encrypt a disk"
        ]
      },
      {
        "question": "What does a full format do that a quick format does not?",
        "options": [
          "Create a file system",
          "Scan every sector for defects",
          "Delete the partition table",
          "Install the bootloader"
        ]
      },
      {
        "question": "Which file system is the default on modern Windows?",
        "options": [
          "ext4",
          "FAT32",
          "NTFS",
          "exFAT"
        ]
      },
      {
        "question": "What is the maximum individual file size on a FAT32 volume?",
        "options": [
          "2 GB",
          "4 GB",
          "16 GB",
          "Unlimited"
        ]
      },
      {
        "question": "Which path is absolute?",
        "options": [
          "docs\\report.pdf",
          "..\\report.pdf",
          "C:\\Users\\Sam\\report.pdf",
          "report.pdf"
        ]
      },
      {
        "question": "On Linux, Report.txt and report.txt are:",
        "options": [
          "The same file",
          "Two different files",
          "Invalid names",
          "Automatically merged"
        ]
      },
      {
        "question": "Reorganising fragmented files on a disk is called:",
        "options": [
          "Partitioning",
          "Formatting",
          "Defragmentation",
          "Caching"
        ]
      },
      {
        "question": "A rising count of physical bad sectors usually means:",
        "options": [
          "The disk needs defragmenting",
          "The drive is failing and should be backed up",
          "The file system is wrong",
          "More RAM is needed"
        ]
      }
    ]
  },
  {
    "id": "module-6",
    "number": 6,
    "title": "DHCP & IP Addressing",
    "subtitle": "IP assignment, NAT, subnetting, and address classes",
    "category": "Networking",
    "level": "Intermediate",
    "icon": "Network",
    "concepts": [
      {
        "id": "m6-1",
        "term": "Network ID & Host ID",
        "summary": "Every IP address splits into a network part and a device part.",
        "category": "Networking"
      },
      {
        "id": "m6-2",
        "term": "Subnet Mask",
        "summary": "The value that separates the network portion from the host portion.",
        "category": "Networking"
      },
      {
        "id": "m6-3",
        "term": "IP Classes",
        "summary": "The traditional grouping of IPv4 addresses by network size.",
        "category": "Networking"
      },
      {
        "id": "m6-4",
        "term": "CIDR",
        "summary": "Flexible prefix notation that replaced rigid address classes.",
        "category": "Networking"
      },
      {
        "id": "m6-5",
        "term": "Private IP",
        "summary": "Internal address ranges that are not routable on the internet.",
        "category": "Networking"
      },
      {
        "id": "m6-6",
        "term": "Public IP",
        "summary": "Globally unique, internet-routable addresses allocated by ISPs.",
        "category": "Networking"
      },
      {
        "id": "m6-7",
        "term": "Bogon & Reserved Addresses",
        "summary": "Addresses that should never appear as a source on the public internet.",
        "category": "Networking"
      },
      {
        "id": "m6-8",
        "term": "Default Gateway",
        "summary": "The router a device sends traffic to when the destination is not local.",
        "category": "Networking"
      },
      {
        "id": "m6-9",
        "term": "Static vs Dynamic IP",
        "summary": "Manually fixed addresses versus automatically leased ones.",
        "category": "Networking"
      },
      {
        "id": "m6-10",
        "term": "DHCP",
        "summary": "The protocol that automatically hands out IP configuration.",
        "category": "Networking"
      },
      {
        "id": "m6-11",
        "term": "APIPA",
        "summary": "The self-assigned fallback address used when DHCP fails.",
        "category": "Networking"
      },
      {
        "id": "m6-12",
        "term": "NAT",
        "summary": "Translating private addresses to a public one for internet access.",
        "category": "Networking"
      },
      {
        "id": "m6-13",
        "term": "PAT",
        "summary": "Many private hosts sharing one public IP by using port numbers.",
        "category": "Networking"
      },
      {
        "id": "m6-14",
        "term": "NAT Table",
        "summary": "The record of active translations that lets replies find their way home.",
        "category": "Networking"
      },
      {
        "id": "m6-15",
        "term": "Floating IP",
        "summary": "A movable address that can be reassigned between servers instantly.",
        "category": "Networking"
      }
    ],
    "quiz": [
      {
        "question": "Which part of an IP address identifies the specific device?",
        "options": [
          "Network ID",
          "Host ID",
          "Subnet mask",
          "Gateway"
        ]
      },
      {
        "question": "CIDR notation 192.168.1.0/24 means how many network bits?",
        "options": [
          "8",
          "16",
          "24",
          "32"
        ]
      },
      {
        "question": "Which IP class covers the range 192-223?",
        "options": [
          "Class A",
          "Class B",
          "Class C",
          "Class D"
        ]
      },
      {
        "question": "Which of these is a private IP address range?",
        "options": [
          "8.8.8.8",
          "192.168.x.x",
          "172.32.x.x",
          "11.0.0.1"
        ]
      },
      {
        "question": "A packet arriving from the internet with a source of 10.0.0.5 is:",
        "options": [
          "Normal traffic",
          "A bogon that should be filtered",
          "A DNS reply",
          "A broadcast"
        ]
      },
      {
        "question": "What does a host do with a packet destined outside its own network?",
        "options": [
          "Drops it",
          "Broadcasts it",
          "Sends it to the default gateway",
          "Sends it to the DNS server"
        ]
      },
      {
        "question": "Which IP type is manually configured and never changes?",
        "options": [
          "Dynamic",
          "Static",
          "Floating",
          "APIPA"
        ]
      },
      {
        "question": "What protocol automatically assigns IP addresses to devices?",
        "options": [
          "DNS",
          "DHCP",
          "NAT",
          "HTTP"
        ]
      },
      {
        "question": "What are the four steps of the DHCP process?",
        "options": [
          "Detect, Open, Read, Accept",
          "Discover, Offer, Request, Acknowledge",
          "Deny, Order, Route, Assign",
          "Direct, Observe, Reply, Ack"
        ]
      },
      {
        "question": "APIPA assigns addresses in which range?",
        "options": [
          "10.x.x.x",
          "192.168.x.x",
          "169.254.x.x",
          "172.16.x.x"
        ]
      },
      {
        "question": "NAT translates which types of addresses?",
        "options": [
          "MAC to IP",
          "Private to public IP",
          "IPv4 to IPv6",
          "Static to dynamic"
        ]
      },
      {
        "question": "PAT allows many private IPs to share one public IP by using:",
        "options": [
          "MAC addresses",
          "Port numbers",
          "Subnet masks",
          "DNS names"
        ]
      }
    ]
  },
  {
    "id": "module-31",
    "number": 31,
    "title": "Computer Networking Basics",
    "subtitle": "Network types, topologies, addressing, and communication modes",
    "category": "Networking",
    "level": "Beginner",
    "icon": "Share2",
    "concepts": [
      {
        "id": "m31-1",
        "term": "Computer Network",
        "summary": "A group of connected devices that share data and resources.",
        "category": "Networking"
      },
      {
        "id": "m31-2",
        "term": "PAN",
        "summary": "A personal network covering the few metres around one person.",
        "category": "Networking"
      },
      {
        "id": "m31-3",
        "term": "LAN",
        "summary": "A network covering a single site such as a home or office.",
        "category": "Networking"
      },
      {
        "id": "m31-4",
        "term": "CAN",
        "summary": "A network joining several buildings on one campus.",
        "category": "Networking"
      },
      {
        "id": "m31-5",
        "term": "MAN",
        "summary": "A network spanning a city or metropolitan area.",
        "category": "Networking"
      },
      {
        "id": "m31-6",
        "term": "WAN",
        "summary": "A network spanning large distances and joining many LANs.",
        "category": "Networking"
      },
      {
        "id": "m31-7",
        "term": "Ethernet",
        "summary": "The standard wired networking technology, defined by IEEE 802.3.",
        "category": "Networking"
      },
      {
        "id": "m31-8",
        "term": "Wi-Fi",
        "summary": "Wireless networking defined by the IEEE 802.11 family.",
        "category": "Networking"
      },
      {
        "id": "m31-9",
        "term": "NIC",
        "summary": "The hardware that physically connects a device to a network.",
        "category": "Hardware"
      },
      {
        "id": "m31-10",
        "term": "MAC Address",
        "summary": "A unique 48-bit hardware identifier burned into every NIC.",
        "category": "Networking"
      },
      {
        "id": "m31-11",
        "term": "IPv4 vs IPv6",
        "summary": "The two generations of internet addressing.",
        "category": "Networking"
      },
      {
        "id": "m31-12",
        "term": "Frames, Packets, Segments & Datagrams",
        "summary": "The same data carries a different name at each network layer.",
        "category": "Networking"
      },
      {
        "id": "m31-13",
        "term": "Encapsulation",
        "summary": "Each layer wraps the layer above it with its own header.",
        "category": "Networking"
      },
      {
        "id": "m31-14",
        "term": "Communication Modes",
        "summary": "How many recipients a transmission is aimed at.",
        "category": "Networking"
      },
      {
        "id": "m31-15",
        "term": "Transmission Modes",
        "summary": "Which directions data can flow, and whether at the same time.",
        "category": "Networking"
      },
      {
        "id": "m31-16",
        "term": "Network Topologies",
        "summary": "The physical or logical shape of how devices are connected.",
        "category": "Networking"
      },
      {
        "id": "m31-17",
        "term": "Star & Mesh Topology",
        "summary": "Two common layouts at opposite ends of the resilience scale.",
        "category": "Networking"
      },
      {
        "id": "m31-18",
        "term": "Workgroup vs Domain",
        "summary": "Two models for managing accounts across a network.",
        "category": "OS"
      }
    ],
    "quiz": [
      {
        "question": "Bluetooth connecting your phone to headphones is an example of a:",
        "options": [
          "LAN",
          "WAN",
          "PAN",
          "CAN"
        ]
      },
      {
        "question": "Which network type covers a small area like an office or home?",
        "options": [
          "WAN",
          "LAN",
          "MAN",
          "PAN"
        ]
      },
      {
        "question": "Which network type spans countries or continents?",
        "options": [
          "LAN",
          "CAN",
          "MAN",
          "WAN"
        ]
      },
      {
        "question": "Which networking standard does Wi-Fi use?",
        "options": [
          "IEEE 802.3",
          "IEEE 802.11",
          "IEEE 802.1",
          "IEEE 802.15"
        ]
      },
      {
        "question": "A MAC address is how many bits long?",
        "options": [
          "32 bits",
          "48 bits",
          "64 bits",
          "128 bits"
        ]
      },
      {
        "question": "How many addresses does IPv4 provide?",
        "options": [
          "~4.3 billion (32-bit)",
          "~340 undecillion (128-bit)",
          "~65 thousand (16-bit)",
          "Unlimited"
        ]
      },
      {
        "question": "At which layer is data called a frame?",
        "options": [
          "Layer 1",
          "Layer 2",
          "Layer 3",
          "Layer 4"
        ]
      },
      {
        "question": "TCP produces a segment; what does UDP produce?",
        "options": [
          "A frame",
          "A packet",
          "A datagram",
          "A bit stream"
        ]
      },
      {
        "question": "One-to-all communication on a network segment is called:",
        "options": [
          "Unicast",
          "Multicast",
          "Broadcast",
          "Anycast"
        ]
      },
      {
        "question": "A walkie-talkie, where only one side can talk at a time, is:",
        "options": [
          "Simplex",
          "Half-duplex",
          "Full-duplex",
          "Multicast"
        ]
      },
      {
        "question": "Which topology connects all devices to a central switch?",
        "options": [
          "Bus",
          "Ring",
          "Star",
          "Mesh"
        ]
      },
      {
        "question": "Which network model uses a central server for authentication?",
        "options": [
          "Workgroup",
          "Domain",
          "PAN",
          "Bus topology"
        ]
      }
    ]
  },
  {
    "id": "cloud-foundations",
    "number": "C1",
    "title": "Cloud Computing Foundations",
    "subtitle": "Service models, deployment models, and core cloud concepts",
    "category": "Cloud",
    "level": "Beginner",
    "icon": "Cloud",
    "concepts": [
      {
        "id": "cf-1",
        "term": "Cloud Computing",
        "summary": "On-demand delivery of computing services over the internet.",
        "category": "Cloud"
      },
      {
        "id": "cf-2",
        "term": "IaaS",
        "summary": "Infrastructure as a Service — rented compute, storage, networking.",
        "category": "Cloud"
      },
      {
        "id": "cf-3",
        "term": "PaaS",
        "summary": "Platform as a Service — managed runtime to deploy apps.",
        "category": "Cloud"
      },
      {
        "id": "cf-4",
        "term": "SaaS",
        "summary": "Software as a Service — ready-to-use apps delivered online.",
        "category": "Cloud"
      },
      {
        "id": "cf-5",
        "term": "Public Cloud",
        "summary": "Shared, multi-tenant infrastructure owned by a provider.",
        "category": "Cloud"
      },
      {
        "id": "cf-6",
        "term": "Private Cloud",
        "summary": "Cloud infrastructure dedicated to a single organization.",
        "category": "Cloud"
      },
      {
        "id": "cf-7",
        "term": "Hybrid Cloud",
        "summary": "A mix of public and private clouds working together.",
        "category": "Cloud"
      },
      {
        "id": "cf-8",
        "term": "OpEx vs CapEx",
        "summary": "Operational spending (rent) vs capital spending (buy).",
        "category": "Cloud"
      },
      {
        "id": "cf-9",
        "term": "Elasticity",
        "summary": "Automatically scaling resources to match demand.",
        "category": "Cloud"
      },
      {
        "id": "cf-10",
        "term": "Regions & Availability Zones",
        "summary": "Geographic isolation for performance and resilience.",
        "category": "Cloud"
      }
    ],
    "quiz": [
      {
        "question": "Which service model lets you manage only your application code?",
        "options": [
          "IaaS",
          "PaaS",
          "SaaS",
          "On-premises"
        ]
      },
      {
        "question": "Gmail and Microsoft 365 are examples of:",
        "options": [
          "IaaS",
          "PaaS",
          "SaaS",
          "FaaS"
        ]
      },
      {
        "question": "Pay-as-you-go cloud billing is an example of which spending model?",
        "options": [
          "CapEx",
          "OpEx",
          "Depreciation",
          "Amortization"
        ]
      },
      {
        "question": "Which deployment model combines public and private clouds?",
        "options": [
          "Public",
          "Private",
          "Hybrid",
          "Community"
        ]
      },
      {
        "question": "Automatically adding servers when traffic spikes is called:",
        "options": [
          "Elasticity",
          "Virtualization",
          "Containerization",
          "Replication"
        ]
      },
      {
        "question": "What is an Availability Zone?",
        "options": [
          "A billing tier",
          "An isolated data center within a region",
          "A type of VM",
          "A storage class"
        ]
      },
      {
        "question": "Which model gives you the most control but the most responsibility?",
        "options": [
          "SaaS",
          "PaaS",
          "IaaS",
          "FaaS"
        ]
      },
      {
        "question": "Why would an organization choose a private cloud?",
        "options": [
          "Lowest cost",
          "Maximum scalability",
          "Control and compliance",
          "Zero maintenance"
        ]
      }
    ]
  },
  {
    "id": "virtualization",
    "number": "C2",
    "title": "Virtualization & Containers",
    "subtitle": "Hypervisors, virtual machines, Docker, and Kubernetes",
    "category": "OS",
    "level": "Intermediate",
    "icon": "Boxes",
    "concepts": [
      {
        "id": "v-1",
        "term": "Hypervisor",
        "summary": "Software that creates and runs virtual machines by abstracting hardware.",
        "category": "OS"
      },
      {
        "id": "v-2",
        "term": "Type 1 Hypervisor",
        "summary": "Bare-metal hypervisor running directly on hardware.",
        "category": "OS"
      },
      {
        "id": "v-3",
        "term": "Type 2 Hypervisor",
        "summary": "Hosted hypervisor running on top of an OS.",
        "category": "OS"
      },
      {
        "id": "v-4",
        "term": "Virtual Machine",
        "summary": "An emulated computer with its own guest OS.",
        "category": "OS"
      },
      {
        "id": "v-5",
        "term": "Container",
        "summary": "A lightweight package sharing the host OS kernel.",
        "category": "OS"
      },
      {
        "id": "v-6",
        "term": "Docker",
        "summary": "The leading platform for building, shipping, and running containers.",
        "category": "OS"
      },
      {
        "id": "v-7",
        "term": "Kubernetes",
        "summary": "Orchestration system that manages containers at scale.",
        "category": "OS"
      },
      {
        "id": "v-8",
        "term": "Pod",
        "summary": "The smallest deployable unit in Kubernetes.",
        "category": "OS"
      },
      {
        "id": "v-9",
        "term": "VM vs Container",
        "summary": "Full OS (VM) vs shared kernel (container) — the core trade-off.",
        "category": "OS"
      },
      {
        "id": "v-10",
        "term": "Container Image",
        "summary": "A read-only template used to create containers.",
        "category": "OS"
      }
    ],
    "quiz": [
      {
        "question": "Which hypervisor type runs directly on physical hardware?",
        "options": [
          "Type 2",
          "Type 1",
          "Hosted",
          "Container runtime"
        ]
      },
      {
        "question": "VirtualBox is an example of which hypervisor type?",
        "options": [
          "Type 1",
          "Type 2",
          "Bare-metal",
          "Container"
        ]
      },
      {
        "question": "What do containers share with the host?",
        "options": [
          "A full guest OS",
          "The host OS kernel",
          "Nothing",
          "A hypervisor"
        ]
      },
      {
        "question": "Which tool orchestrates containers at scale?",
        "options": [
          "Docker",
          "Kubernetes",
          "VirtualBox",
          "ESXi"
        ]
      },
      {
        "question": "What is the smallest deployable unit in Kubernetes?",
        "options": [
          "Container",
          "Pod",
          "Node",
          "Cluster"
        ]
      },
      {
        "question": "A key advantage of containers over VMs is:",
        "options": [
          "Stronger isolation",
          "Full guest OS",
          "Lighter and faster to start",
          "Built-in hypervisor"
        ]
      },
      {
        "question": "Docker is primarily used to:",
        "options": [
          "Manage VMs",
          "Build and run containers",
          "Provide IaaS",
          "Replace Kubernetes"
        ]
      },
      {
        "question": "A virtual machine includes its own:",
        "options": [
          "Shared kernel",
          "Guest operating system",
          "Container runtime",
          "Pod"
        ]
      }
    ]
  },
  {
    "id": "cloud-networking",
    "number": "C3",
    "title": "Cloud Networking",
    "subtitle": "VPCs, subnets, load balancers, CDN, and connectivity",
    "category": "Networking",
    "level": "Intermediate",
    "icon": "Network",
    "concepts": [
      {
        "id": "cn-1",
        "term": "VPC",
        "summary": "A virtual private network you define inside the cloud.",
        "category": "Networking"
      },
      {
        "id": "cn-2",
        "term": "Subnets",
        "summary": "Segments of a VPC, typically public or private.",
        "category": "Networking"
      },
      {
        "id": "cn-3",
        "term": "Security Groups",
        "summary": "Instance-level virtual firewalls controlling traffic.",
        "category": "Networking"
      },
      {
        "id": "cn-4",
        "term": "Load Balancer",
        "summary": "Distributes incoming traffic across multiple targets.",
        "category": "Networking"
      },
      {
        "id": "cn-5",
        "term": "CDN",
        "summary": "Content Delivery Network — caches content at edge locations.",
        "category": "Networking"
      },
      {
        "id": "cn-6",
        "term": "Cloud DNS",
        "summary": "Managed domain name resolution service.",
        "category": "Networking"
      },
      {
        "id": "cn-7",
        "term": "VPC Peering",
        "summary": "Directly connects two VPCs so they can talk privately.",
        "category": "Networking"
      },
      {
        "id": "cn-8",
        "term": "NAT Gateway",
        "summary": "Gives private subnet resources outbound internet access.",
        "category": "Networking"
      },
      {
        "id": "cn-9",
        "term": "Direct Connect",
        "summary": "A dedicated private network line from your site to the cloud.",
        "category": "Networking"
      },
      {
        "id": "cn-10",
        "term": "Transit Gateway",
        "summary": "A central hub that interconnects many VPCs and networks.",
        "category": "Networking"
      }
    ],
    "quiz": [
      {
        "question": "What does a VPC provide in the cloud?",
        "options": [
          "A public website",
          "An isolated virtual network",
          "A managed database",
          "A CDN"
        ]
      },
      {
        "question": "Where should you place a database for security?",
        "options": [
          "Public subnet",
          "Private subnet",
          "Internet gateway",
          "CDN edge"
        ]
      },
      {
        "question": "A Security Group is best described as:",
        "options": [
          "A subnet type",
          "An instance-level firewall",
          "A load balancer",
          "A DNS record"
        ]
      },
      {
        "question": "A Layer 7 load balancer routes traffic by:",
        "options": [
          "TCP port only",
          "HTTP URL/path",
          "MAC address",
          "IP class"
        ]
      },
      {
        "question": "A CDN reduces latency by:",
        "options": [
          "Adding more servers",
          "Caching content near users at edge locations",
          "Using faster CPUs",
          "Blocking traffic"
        ]
      },
      {
        "question": "NAT Gateway provides what to private subnet resources?",
        "options": [
          "Inbound internet access",
          "Outbound internet access only",
          "Static public IPs",
          "DNS resolution"
        ]
      },
      {
        "question": "VPC Peering allows traffic between VPCs over:",
        "options": [
          "The public internet",
          "Private IP addresses",
          "A VPN tunnel",
          "A CDN"
        ]
      },
      {
        "question": "Direct Connect differs from VPN by being:",
        "options": [
          "Slower",
          "A dedicated private fiber line",
          "Internet-based",
          "Free"
        ]
      }
    ]
  },
  {
    "id": "cloud-storage",
    "number": "C4",
    "title": "Cloud Storage & Data",
    "subtitle": "Object, block, file storage, managed databases, and data lakes",
    "category": "Storage",
    "level": "Intermediate",
    "icon": "Database",
    "concepts": [
      {
        "id": "cs-1",
        "term": "Object Storage",
        "summary": "Stores unstructured data as objects accessed over HTTP.",
        "category": "Storage"
      },
      {
        "id": "cs-2",
        "term": "Block Storage",
        "summary": "Raw disk volumes attached to a virtual machine.",
        "category": "Storage"
      },
      {
        "id": "cs-3",
        "term": "File Storage",
        "summary": "A shared file system multiple machines can mount.",
        "category": "Storage"
      },
      {
        "id": "cs-3b",
        "term": "NAS vs SAN",
        "summary": "Two shared-storage architectures: file-level vs block-level access.",
        "category": "Storage"
      },
      {
        "id": "cs-3c",
        "term": "RAID",
        "summary": "Combines multiple disks into one logical unit for performance, redundancy, or both.",
        "category": "Storage"
      },
      {
        "id": "cs-4",
        "term": "Managed Database",
        "summary": "A database the cloud provider operates for you.",
        "category": "Storage"
      },
      {
        "id": "cs-5",
        "term": "NoSQL",
        "summary": "Non-relational databases for flexible, massive-scale data.",
        "category": "Storage"
      },
      {
        "id": "cs-6",
        "term": "Data Lake",
        "summary": "A central repository storing raw data at massive scale.",
        "category": "Storage"
      },
      {
        "id": "cs-7",
        "term": "Snapshots",
        "summary": "Point-in-time copies of a volume for backup and recovery.",
        "category": "Storage"
      },
      {
        "id": "cs-8",
        "term": "Storage Tiers",
        "summary": "Cost classes based on access frequency: hot, cool, archive.",
        "category": "Storage"
      },
      {
        "id": "cs-9",
        "term": "Data Replication",
        "summary": "Copying data across AZs or regions for durability.",
        "category": "Storage"
      },
      {
        "id": "cs-10",
        "term": "Ephemeral Storage",
        "summary": "Temporary storage that lasts only while a VM/instance runs.",
        "category": "Storage"
      }
    ],
    "quiz": [
      {
        "question": "Which storage type is accessed over HTTP and scales infinitely?",
        "options": [
          "Block storage",
          "Object storage",
          "File storage",
          "Ephemeral storage"
        ]
      },
      {
        "question": "EBS volumes are an example of:",
        "options": [
          "Object storage",
          "Block storage",
          "File storage",
          "Archive tier"
        ]
      },
      {
        "question": "Which storage allows multiple instances to access the same share?",
        "options": [
          "Object storage",
          "Block storage",
          "File storage",
          "Instance store"
        ]
      },
      {
        "question": "A managed database relieves you from:",
        "options": [
          "Writing queries",
          "Patching, backups, and failover",
          "Choosing a schema",
          "Connecting to it"
        ]
      },
      {
        "question": "NoSQL databases are best for:",
        "options": [
          "Strict relational schemas",
          "Flexible, massive-scale data",
          "ACID transactions only",
          "Small datasets"
        ]
      },
      {
        "question": "A data lake primarily stores:",
        "options": [
          "Processed structured data",
          "Raw data at massive scale",
          "Only images",
          "Only backups"
        ]
      },
      {
        "question": "Archive storage tier is chosen for data that is:",
        "options": [
          "Accessed constantly",
          "Rarely accessed",
          "Never stored",
          "Public"
        ]
      },
      {
        "question": "Ephemeral storage data is lost when:",
        "options": [
          "You restart the app",
          "The instance stops or terminates",
          "You take a snapshot",
          "You replicate it"
        ]
      }
    ]
  },
  {
    "id": "cloud-security",
    "number": "C5",
    "title": "Cloud Security & Identity",
    "subtitle": "IAM, zero trust, encryption, and the shared responsibility model",
    "category": "Cloud",
    "level": "Advanced",
    "icon": "ShieldCheck",
    "concepts": [
      {
        "id": "sec-1",
        "term": "IAM",
        "summary": "Identity and Access Management — controls who can do what.",
        "category": "Cloud"
      },
      {
        "id": "sec-2",
        "term": "Least Privilege",
        "summary": "Grant only the minimum access needed to do the job.",
        "category": "Cloud"
      },
      {
        "id": "sec-3",
        "term": "Zero Trust",
        "summary": "Never trust, always verify — no implicit network trust.",
        "category": "Cloud"
      },
      {
        "id": "sec-4",
        "term": "Encryption at Rest",
        "summary": "Encrypting data stored on disk so stolen drives can't be read.",
        "category": "Cloud"
      },
      {
        "id": "sec-5",
        "term": "Encryption in Transit",
        "summary": "Encrypting data as it travels over networks (TLS/SSL).",
        "category": "Cloud"
      },
      {
        "id": "sec-6",
        "term": "KMS",
        "summary": "Key Management Service — centrally manages encryption keys.",
        "category": "Cloud"
      },
      {
        "id": "sec-7",
        "term": "Shared Responsibility",
        "summary": "Security is split between provider and customer.",
        "category": "Cloud"
      },
      {
        "id": "sec-8",
        "term": "MFA",
        "summary": "Multi-Factor Authentication — a second proof beyond password.",
        "category": "Cloud"
      },
      {
        "id": "sec-9",
        "term": "SSO",
        "summary": "Single Sign-On — one login unlocks many applications.",
        "category": "Cloud"
      },
      {
        "id": "sec-10",
        "term": "Compliance",
        "summary": "Meeting standards like SOC 2, ISO 27001, and GDPR.",
        "category": "Cloud"
      }
    ],
    "quiz": [
      {
        "question": "The principle of granting only minimum needed access is:",
        "options": [
          "Zero Trust",
          "Least Privilege",
          "SSO",
          "MFA"
        ]
      },
      {
        "question": "\"Never trust, always verify\" describes which model?",
        "options": [
          "Castle-and-moat",
          "Zero Trust",
          "Shared responsibility",
          "Least privilege"
        ]
      },
      {
        "question": "Encrypting data on disk protects against:",
        "options": [
          "Network eavesdropping",
          "Stolen or disposed drives being read",
          "DDoS attacks",
          "Weak passwords"
        ]
      },
      {
        "question": "TLS is used for:",
        "options": [
          "Encryption at rest",
          "Encryption in transit",
          "Key storage",
          "Access control"
        ]
      },
      {
        "question": "Under the shared responsibility model, the customer always secures:",
        "options": [
          "Physical data centers",
          "Their data and access",
          "The host hypervisor",
          "Network hardware"
        ]
      },
      {
        "question": "MFA protects accounts mainly by:",
        "options": [
          "Requiring longer passwords",
          "Adding a second verification factor",
          "Locking after one attempt",
          "Hiding the username"
        ]
      },
      {
        "question": "SSO lets a user:",
        "options": [
          "Use no password",
          "Log in once to access many apps",
          "Bypass IAM",
          "Disable MFA"
        ]
      },
      {
        "question": "A KMS is responsible for:",
        "options": [
          "Routing traffic",
          "Managing encryption keys",
          "Load balancing",
          "DNS resolution"
        ]
      }
    ]
  },
  {
    "id": "cloud-architecture",
    "number": "C6",
    "title": "Cloud Architecture & Scalability",
    "subtitle": "Microservices, serverless, auto-scaling, HA/DR, and FinOps",
    "category": "Cloud",
    "level": "Expert",
    "icon": "Workflow",
    "concepts": [
      {
        "id": "ca-1",
        "term": "Microservices",
        "summary": "Splitting an app into small, independently deployable services.",
        "category": "Cloud"
      },
      {
        "id": "ca-2",
        "term": "Serverless",
        "summary": "Run code without managing servers — pay per invocation.",
        "category": "Cloud"
      },
      {
        "id": "ca-3",
        "term": "Auto-scaling",
        "summary": "Automatically adjusts the number of instances to match load.",
        "category": "Cloud"
      },
      {
        "id": "ca-4",
        "term": "High Availability",
        "summary": "Designing systems to stay up through component failures.",
        "category": "Cloud"
      },
      {
        "id": "ca-5",
        "term": "RTO & RPO",
        "summary": "Recovery Time Objective and Recovery Point Objective.",
        "category": "Cloud"
      },
      {
        "id": "ca-6",
        "term": "Multi-region",
        "summary": "Deploying across multiple regions for global resilience.",
        "category": "Cloud"
      },
      {
        "id": "ca-7",
        "term": "Infrastructure as Code",
        "summary": "Defining infrastructure declaratively in code (Terraform).",
        "category": "Cloud"
      },
      {
        "id": "ca-8",
        "term": "CI/CD",
        "summary": "Automated build, test, and deployment pipeline.",
        "category": "Cloud"
      },
      {
        "id": "ca-9",
        "term": "Event-driven Architecture",
        "summary": "Services react to events/messages instead of direct calls.",
        "category": "Cloud"
      },
      {
        "id": "ca-10",
        "term": "FinOps",
        "summary": "Cloud financial management — optimizing cost at scale.",
        "category": "Cloud"
      }
    ],
    "quiz": [
      {
        "question": "Splitting a monolith into small independently deployable services is:",
        "options": [
          "Serverless",
          "Microservices",
          "IaC",
          "FinOps"
        ]
      },
      {
        "question": "Serverless (FaaS) is best suited for:",
        "options": [
          "Long-running stateful apps",
          "Event-driven bursty workloads",
          "Huge databases",
          "Legacy monoliths"
        ]
      },
      {
        "question": "Auto-scaling that adds instances during a traffic spike is:",
        "options": [
          "Scaling in",
          "Scaling out",
          "RTO",
          "Tiering"
        ]
      },
      {
        "question": "99.99% availability corresponds to roughly:",
        "options": [
          "~52 min downtime/year",
          "~8.7 hours/year",
          "~zero downtime",
          "~3.6 days/year"
        ]
      },
      {
        "question": "RPO measures:",
        "options": [
          "Time to recover",
          "Acceptable data loss in time",
          "Number of backups",
          "Region count"
        ]
      },
      {
        "question": "Multi-region architecture primarily provides:",
        "options": [
          "Lower cost",
          "Region-level failure resilience",
          "Simpler code",
          "No replication needed"
        ]
      },
      {
        "question": "Terraform is an example of:",
        "options": [
          "CI/CD",
          "Infrastructure as Code",
          "Serverless",
          "A CDN"
        ]
      },
      {
        "question": "FinOps is the practice of:",
        "options": [
          "Writing faster code",
          "Cloud cost optimization and accountability",
          "Scaling containers",
          "Managing encryption keys"
        ]
      }
    ]
  },
  {
    "id": "it-fundamentals-internals",
    "number": "F1",
    "title": "IT Fundamentals: Binary & OS Internals",
    "subtitle": "Bits & bytes, BIOS/UEFI, processes, kernel space, and the CLI",
    "category": "Hardware",
    "level": "Beginner",
    "icon": "Cpu",
    "concepts": [
      {
        "id": "f1-1",
        "term": "Binary & Bits",
        "summary": "Computers work in base-2, so everything is ultimately 0s and 1s.",
        "category": "Hardware"
      },
      {
        "id": "f1-2",
        "term": "Number Systems",
        "summary": "Decimal, binary, and hexadecimal are three ways to write the same value.",
        "category": "Hardware"
      },
      {
        "id": "f1-3",
        "term": "Converting Between Bases",
        "summary": "Binary to decimal is place values; binary to hex is groups of four bits.",
        "category": "Hardware"
      },
      {
        "id": "f1-4",
        "term": "Hexadecimal in Practice",
        "summary": "Where you actually meet hex in day-to-day IT work.",
        "category": "Hardware"
      },
      {
        "id": "f1-5",
        "term": "Bytes & Encoding",
        "summary": "Bytes become readable text through encoding standards.",
        "category": "Hardware"
      },
      {
        "id": "f1-6",
        "term": "Input, Process, Output, Storage",
        "summary": "The fundamental cycle every computing task follows.",
        "category": "Hardware"
      },
      {
        "id": "f1-7",
        "term": "BIOS vs UEFI",
        "summary": "Firmware that runs before the operating system loads.",
        "category": "Hardware"
      },
      {
        "id": "f1-8",
        "term": "Process vs Thread",
        "summary": "A process is a running program; a thread is a task inside it.",
        "category": "OS"
      },
      {
        "id": "f1-9",
        "term": "Kernel vs User Space",
        "summary": "The kernel has full hardware access; applications are deliberately restricted.",
        "category": "OS"
      },
      {
        "id": "f1-10",
        "term": "Virtual Memory",
        "summary": "Disk space used to extend RAM so more can run at once.",
        "category": "OS"
      },
      {
        "id": "f1-11",
        "term": "CLI Basics",
        "summary": "Text command interfaces give direct, scriptable control of a system.",
        "category": "OS"
      }
    ],
    "quiz": [
      {
        "question": "How many bits are in one byte?",
        "options": [
          "4",
          "8",
          "16",
          "1024"
        ]
      },
      {
        "question": "Which number system uses digits 0-9 and letters A-F?",
        "options": [
          "Binary",
          "Decimal",
          "Hexadecimal",
          "Octal"
        ]
      },
      {
        "question": "What is binary 1101 in decimal?",
        "options": [
          "11",
          "13",
          "14",
          "15"
        ]
      },
      {
        "question": "What is decimal 255 in hexadecimal?",
        "options": [
          "FF",
          "F0",
          "99",
          "256"
        ]
      },
      {
        "question": "How many binary digits does one hexadecimal digit represent?",
        "options": [
          "2",
          "3",
          "4",
          "8"
        ]
      },
      {
        "question": "An error code shown as 0x80004005 is written in:",
        "options": [
          "Binary",
          "Decimal",
          "Hexadecimal",
          "ASCII"
        ]
      },
      {
        "question": "UEFI improves over BIOS by adding:",
        "options": [
          "Secure Boot and >2TB disk support",
          "More RAM",
          "Faster CPU",
          "Better graphics"
        ]
      },
      {
        "question": "A thread differs from a process because a thread:",
        "options": [
          "Has its own memory space",
          "Shares memory with sibling threads",
          "Cannot run independently",
          "Is always slower"
        ]
      },
      {
        "question": "Where do applications run with restricted privileges?",
        "options": [
          "Kernel space",
          "User space",
          "Bootloader",
          "BIOS"
        ]
      },
      {
        "question": "Virtual memory extends RAM by using:",
        "options": [
          "The CPU cache",
          "Disk space (swap)",
          "The GPU",
          "Network storage only"
        ]
      },
      {
        "question": "Which is a Linux command-line shell?",
        "options": [
          "PowerShell",
          "Bash",
          "CMD only",
          "Registry"
        ]
      }
    ]
  },
  {
    "id": "osi-protocols",
    "number": "N1",
    "title": "OSI Model & Core Protocols",
    "subtitle": "The 7 layers, DNS, NAT, ARP, and key protocols",
    "category": "Networking",
    "level": "Intermediate",
    "icon": "Network",
    "labs": [
      {
        "labId": "osi",
        "label": "3D OSI Model"
      },
      {
        "labId": "tcp",
        "label": "TCP Animation"
      },
      {
        "labId": "udp",
        "label": "UDP Animation"
      },
      {
        "labId": "dns",
        "label": "DNS Resolution"
      }
    ],
    "sessions": [
      {
        "id": "sp-1",
        "q": "Which OSI layer handles IP addressing and routing?",
        "opts": [
          "Layer 2",
          "Layer 3",
          "Layer 4",
          "Layer 7"
        ]
      },
      {
        "id": "sp-2",
        "q": "DNS primarily translates:",
        "opts": [
          "MAC to IP",
          "Domain names to IP addresses",
          "IP to port",
          "URL to MAC"
        ]
      },
      {
        "id": "sp-3",
        "q": "TCP and port numbers belong to which OSI layer?",
        "opts": [
          "Layer 2",
          "Layer 3",
          "Layer 4",
          "Layer 7"
        ]
      }
    ],
    "concepts": [
      {
        "id": "n1-1",
        "term": "OSI Model",
        "summary": "A 7-layer framework describing how network communication works.",
        "category": "Networking"
      },
      {
        "id": "n1-2",
        "term": "Layer 1 - Physical",
        "summary": "Cables, radio, connectors, and the raw bits on the wire.",
        "category": "Networking"
      },
      {
        "id": "n1-3",
        "term": "Layer 2 - Data Link",
        "summary": "MAC addressing and frame delivery within one network segment.",
        "category": "Networking"
      },
      {
        "id": "n1-4",
        "term": "Layer 3 - Network",
        "summary": "IP addressing and routing between different networks.",
        "category": "Networking"
      },
      {
        "id": "n1-5",
        "term": "Layer 4 - Transport",
        "summary": "End-to-end delivery between applications, using ports.",
        "category": "Networking"
      },
      {
        "id": "n1-6",
        "term": "Layers 5 & 6 - Session & Presentation",
        "summary": "Managing conversations and translating data formats.",
        "category": "Networking"
      },
      {
        "id": "n1-7",
        "term": "Layer 7 - Application",
        "summary": "The user-facing protocols such as HTTP, DNS, and SMTP.",
        "category": "Networking"
      },
      {
        "id": "n1-8",
        "term": "DNS",
        "summary": "Translates domain names into the IP addresses machines route on.",
        "category": "Networking"
      },
      {
        "id": "n1-9",
        "term": "DNS Caching & TTL",
        "summary": "Answers are cached at every level to keep lookups fast.",
        "category": "Networking"
      },
      {
        "id": "n1-10",
        "term": "ARP",
        "summary": "Maps a local IP address to the MAC address that owns it.",
        "category": "Networking"
      },
      {
        "id": "n1-11",
        "term": "ICMP",
        "summary": "The diagnostic and error-reporting protocol of the IP layer.",
        "category": "Networking"
      },
      {
        "id": "n1-12",
        "term": "NAT",
        "summary": "Translates private addresses to a public one at the network edge.",
        "category": "Networking"
      },
      {
        "id": "n1-13",
        "term": "HTTP, HTTPS & SSH",
        "summary": "The everyday protocols for web access and remote administration.",
        "category": "Networking"
      },
      {
        "id": "n1-14",
        "term": "SNMP",
        "summary": "The protocol used to monitor and manage network devices.",
        "category": "Networking"
      },
      {
        "id": "n1-15",
        "term": "SMB",
        "summary": "The Windows protocol for sharing files and printers over a network.",
        "category": "Networking"
      },
      {
        "id": "n1-16",
        "term": "DiffServ & QoS",
        "summary": "Marking traffic so that important packets are handled first.",
        "category": "Networking"
      }
    ],
    "quiz": [
      {
        "question": "Which OSI layer handles IP addressing and routing?",
        "options": [
          "Layer 2",
          "Layer 3",
          "Layer 4",
          "Layer 7"
        ]
      },
      {
        "question": "A faulty patch cable is a problem at which layer?",
        "options": [
          "Layer 1",
          "Layer 3",
          "Layer 4",
          "Layer 7"
        ]
      },
      {
        "question": "Switches forwarding frames by MAC address operate at:",
        "options": [
          "Layer 1",
          "Layer 2",
          "Layer 3",
          "Layer 5"
        ]
      },
      {
        "question": "TCP and port numbers belong to which OSI layer?",
        "options": [
          "Layer 2",
          "Layer 3",
          "Layer 4",
          "Layer 7"
        ]
      },
      {
        "question": "DNS primarily translates:",
        "options": [
          "MAC to IP",
          "Domain names to IP addresses",
          "IP to port",
          "URL to MAC"
        ]
      },
      {
        "question": "Which DNS record maps a name to an IPv4 address?",
        "options": [
          "MX",
          "CNAME",
          "A",
          "AAAA"
        ]
      },
      {
        "question": "Why do DNS changes appear to take time to propagate?",
        "options": [
          "The servers are slow",
          "Cached records are kept until their TTL expires",
          "ISPs block them",
          "DNS uses TCP"
        ]
      },
      {
        "question": "ARP maps which two addresses?",
        "options": [
          "IP to MAC",
          "Domain to IP",
          "Port to IP",
          "MAC to port"
        ]
      },
      {
        "question": "Which protocol carries ping and traceroute messages?",
        "options": [
          "TCP",
          "UDP",
          "ICMP",
          "SNMP"
        ]
      },
      {
        "question": "A ping that times out proves:",
        "options": [
          "The host is definitely down",
          "Only that no ICMP reply was received",
          "DNS has failed",
          "The cable is broken"
        ]
      },
      {
        "question": "Which protocol provides secure remote shell access?",
        "options": [
          "HTTP",
          "FTP",
          "SSH",
          "ICMP"
        ]
      },
      {
        "question": "Which protocol is used to monitor network device health?",
        "options": [
          "SMB",
          "SNMP",
          "DiffServ",
          "ARP"
        ]
      },
      {
        "question": "Which SNMP version should be used for secure monitoring?",
        "options": [
          "v1",
          "v2c",
          "v3",
          "All are equal"
        ]
      },
      {
        "question": "Which protocol provides Windows file and printer sharing?",
        "options": [
          "SMB",
          "SNMP",
          "SSH",
          "ICMP"
        ]
      },
      {
        "question": "DiffServ prioritises traffic by writing which value into the IP header?",
        "options": [
          "TTL",
          "DSCP",
          "MAC",
          "Port"
        ]
      }
    ]
  },
  {
    "id": "network-devices-tools",
    "number": "N2",
    "title": "Network Devices & Tools",
    "subtitle": "Routers, switches, firewalls, ping, traceroute, Wireshark",
    "category": "Networking",
    "level": "Intermediate",
    "icon": "Share2",
    "concepts": [
      {
        "id": "n2-1",
        "term": "Router",
        "summary": "Connects separate networks and forwards packets by IP address.",
        "category": "Networking"
      },
      {
        "id": "n2-2",
        "term": "Switch (L2 vs L3)",
        "summary": "Connects devices within a LAN; Layer 3 models also route.",
        "category": "Networking"
      },
      {
        "id": "n2-3",
        "term": "VLAN",
        "summary": "A logical network that splits one physical switch into several.",
        "category": "Networking"
      },
      {
        "id": "n2-4",
        "term": "Native VLAN",
        "summary": "The one VLAN whose traffic crosses a trunk link untagged.",
        "category": "Networking"
      },
      {
        "id": "n2-5",
        "term": "Inter-VLAN Routing",
        "summary": "Letting separate VLANs communicate through a Layer 3 device.",
        "category": "Networking"
      },
      {
        "id": "n2-6",
        "term": "Routing Concepts",
        "summary": "How a router decides where to send each packet.",
        "category": "Networking"
      },
      {
        "id": "n2-7",
        "term": "Routing Protocols",
        "summary": "Protocols routers use to learn paths from each other.",
        "category": "Networking"
      },
      {
        "id": "n2-8",
        "term": "Firewall",
        "summary": "Filters traffic against allow and deny rules.",
        "category": "Networking"
      },
      {
        "id": "n2-9",
        "term": "Load Balancer",
        "summary": "Distributes incoming traffic across several servers.",
        "category": "Networking"
      },
      {
        "id": "n2-10",
        "term": "ping",
        "summary": "Tests whether a host is reachable and how long the round trip takes.",
        "category": "Networking"
      },
      {
        "id": "n2-11",
        "term": "ipconfig / ifconfig",
        "summary": "Shows and refreshes the local IP configuration.",
        "category": "Networking"
      },
      {
        "id": "n2-12",
        "term": "nslookup",
        "summary": "Queries DNS directly to test name resolution.",
        "category": "Networking"
      },
      {
        "id": "n2-13",
        "term": "tracert / traceroute",
        "summary": "Reveals every router hop between you and a destination.",
        "category": "Networking"
      },
      {
        "id": "n2-14",
        "term": "netstat",
        "summary": "Lists open ports, listening services, and active connections.",
        "category": "Networking"
      },
      {
        "id": "n2-15",
        "term": "arp",
        "summary": "Displays and clears the IP-to-MAC address cache.",
        "category": "Networking"
      },
      {
        "id": "n2-16",
        "term": "Wireshark",
        "summary": "Captures and decodes network packets in real time.",
        "category": "Networking"
      }
    ],
    "quiz": [
      {
        "question": "Which device forwards packets between separate networks by IP?",
        "options": [
          "Switch",
          "Router",
          "Hub",
          "Repeater"
        ]
      },
      {
        "question": "A Layer 2 switch forwards frames using:",
        "options": [
          "IP addresses",
          "MAC addresses",
          "Port numbers",
          "URLs"
        ]
      },
      {
        "question": "What is the main purpose of a VLAN?",
        "options": [
          "Speed up cables",
          "Split one switch into separate broadcast domains",
          "Assign IP addresses",
          "Encrypt traffic"
        ]
      },
      {
        "question": "On a trunk link, frames on the native VLAN are sent:",
        "options": [
          "Encrypted",
          "Untagged",
          "Double-tagged",
          "Dropped"
        ]
      },
      {
        "question": "Two VLANs need to communicate. What is required?",
        "options": [
          "A hub",
          "A Layer 3 device such as a router or L3 switch",
          "A longer cable",
          "A DHCP server"
        ]
      },
      {
        "question": "What does the route 0.0.0.0/0 represent?",
        "options": [
          "A blocked network",
          "The default route",
          "The loopback",
          "A broadcast"
        ]
      },
      {
        "question": "Which routing protocol runs the global internet?",
        "options": [
          "RIP",
          "OSPF",
          "EIGRP",
          "BGP"
        ]
      },
      {
        "question": "Which routing protocol is link-state and common in enterprises?",
        "options": [
          "RIP",
          "OSPF",
          "BGP",
          "ARP"
        ]
      },
      {
        "question": "Which tool tests if a host is reachable?",
        "options": [
          "traceroute",
          "ping",
          "netstat",
          "Wireshark"
        ]
      },
      {
        "question": "Which command clears the local DNS cache on Windows?",
        "options": [
          "ipconfig /renew",
          "ipconfig /flushdns",
          "nslookup /clear",
          "netstat -an"
        ]
      },
      {
        "question": "You can reach a site by IP but not by name. The likely fault is:",
        "options": [
          "Routing",
          "DNS",
          "The firewall",
          "The cable"
        ]
      },
      {
        "question": "tracert identifies:",
        "options": [
          "Open ports",
          "Each router hop to a destination",
          "MAC addresses",
          "DNS records"
        ]
      },
      {
        "question": "Which command lists listening ports and active connections?",
        "options": [
          "ping",
          "arp",
          "netstat",
          "tracert"
        ]
      },
      {
        "question": "Which command shows the local IP-to-MAC address cache?",
        "options": [
          "arp -a",
          "ping -a",
          "netstat -r",
          "nslookup"
        ]
      },
      {
        "question": "A firewall primary job is to:",
        "options": [
          "Speed up traffic",
          "Filter traffic by allow/deny rules",
          "Assign MAC addresses",
          "Resolve DNS"
        ]
      }
    ]
  },
  {
    "id": "windows-active-directory",
    "number": "O1",
    "title": "Windows Enterprise & Active Directory",
    "subtitle": "AD DS, Group Policy, NTFS permissions, Windows Server",
    "category": "OS",
    "level": "Intermediate",
    "icon": "HardDrive",
    "concepts": [
      {
        "id": "o1-1",
        "term": "Active Directory (AD DS)",
        "summary": "A directory service for centralized domain authentication.",
        "category": "OS"
      },
      {
        "id": "o1-2",
        "term": "Domain Controller",
        "summary": "A server running AD that authenticates users.",
        "category": "OS"
      },
      {
        "id": "o1-3",
        "term": "Group Policy (GPO)",
        "summary": "Centrally enforces configuration and security settings.",
        "category": "OS"
      },
      {
        "id": "o1-4",
        "term": "NTFS Permissions",
        "summary": "File and folder access control via ACLs.",
        "category": "OS"
      },
      {
        "id": "o1-5",
        "term": "Windows Server",
        "summary": "Microsoft's server OS for enterprise roles.",
        "category": "OS"
      },
      {
        "id": "o1-6",
        "term": "Organizational Units (OUs)",
        "summary": "AD containers for organizing and applying policy.",
        "category": "OS"
      },
      {
        "id": "o1-7",
        "term": "AD-integrated DNS",
        "summary": "DNS stored in AD, replicated across domain controllers.",
        "category": "OS"
      },
      {
        "id": "o1-8",
        "term": "Windows Event Logs",
        "summary": "System, Security, and Application logs for monitoring.",
        "category": "OS"
      }
    ],
    "quiz": [
      {
        "question": "What does a Domain Controller do?",
        "options": [
          "Hosts websites",
          "Authenticates domain logins",
          "Stores files only",
          "Runs containers"
        ]
      },
      {
        "question": "Group Policy (GPO) is used to:",
        "options": [
          "Install hardware",
          "Centrally push settings and security",
          "Assign IP addresses",
          "Format disks"
        ]
      },
      {
        "question": "NTFS permissions are stored as:",
        "options": [
          "DNS records",
          "ACLs on files/folders",
          "Registry keys only",
          "AD users"
        ]
      },
      {
        "question": "Clients locate a Domain Controller via:",
        "options": [
          "ARP",
          "DNS",
          "DHCP only",
          "NetBIOS only"
        ]
      },
      {
        "question": "Organizational Units (OUs) are mainly used to:",
        "options": [
          "Apply policy and organize objects",
          "Set IP ranges",
          "Encrypt disks",
          "Block ports"
        ]
      },
      {
        "question": "Login and access events are recorded in the:",
        "options": [
          "Application log only",
          "Security event log",
          "Page file",
          "Registry"
        ]
      }
    ]
  },
  {
    "id": "linux-administration",
    "number": "O2",
    "title": "Linux Administration",
    "subtitle": "Permissions, systemd, package managers, scripting, users",
    "category": "OS",
    "level": "Intermediate",
    "icon": "Terminal",
    "concepts": [
      {
        "id": "o2-1",
        "term": "File Permissions (rwx)",
        "summary": "Read, write, execute for owner, group, and others.",
        "category": "OS"
      },
      {
        "id": "o2-2",
        "term": "chmod & chown",
        "summary": "Change permissions and ownership of files.",
        "category": "OS"
      },
      {
        "id": "o2-3",
        "term": "systemd & Services",
        "summary": "The service manager that starts and controls background services.",
        "category": "OS"
      },
      {
        "id": "o2-4",
        "term": "Package Managers",
        "summary": "Install and update software — apt (Debian/Ubuntu), yum/dnf (RHEL).",
        "category": "OS"
      },
      {
        "id": "o2-5",
        "term": "Shell Scripting (Bash)",
        "summary": "Automating tasks with Bash scripts.",
        "category": "OS"
      },
      {
        "id": "o2-6",
        "term": "User Management",
        "summary": "Creating users, sudo, and /etc/passwd.",
        "category": "OS"
      },
      {
        "id": "o2-7",
        "term": "Processes & Logs",
        "summary": "ps/top for processes; /var/log for logs.",
        "category": "OS"
      },
      {
        "id": "o2-8",
        "term": "SSH Remote Admin",
        "summary": "Securely manage servers over the network.",
        "category": "OS"
      }
    ],
    "quiz": [
      {
        "question": "In `rwxr-xr-x`, what can \"others\" do?",
        "options": [
          "Read and execute",
          "Read, write, execute",
          "Write only",
          "Nothing"
        ]
      },
      {
        "question": "Which command changes a file's owner?",
        "options": [
          "chmod",
          "chown",
          "useradd",
          "systemctl"
        ]
      },
      {
        "question": "`systemctl enable nginx` makes the service:",
        "options": [
          "Start now only",
          "Start on every boot",
          "Stop on boot",
          "Uninstall"
        ]
      },
      {
        "question": "Which package manager is used on Ubuntu?",
        "options": [
          "yum",
          "dnf",
          "apt",
          "brew"
        ]
      },
      {
        "question": "For security, the recommended SSH login method is:",
        "options": [
          "Root with a short password",
          "SSH keys, no root login",
          "Telnet",
          "Shared accounts"
        ]
      },
      {
        "question": "System logs on Linux are typically found in:",
        "options": [
          "/etc",
          "/var/log",
          "/home",
          "/tmp"
        ]
      }
    ]
  },
  {
    "id": "cybersecurity-fundamentals",
    "number": "S1",
    "title": "Cybersecurity Fundamentals",
    "subtitle": "CIA triad, threats, network security, and identity hardening",
    "category": "Security",
    "level": "Intermediate",
    "icon": "ShieldCheck",
    "concepts": [
      {
        "id": "s1-1",
        "term": "CIA Triad",
        "summary": "Confidentiality, Integrity, Availability — security's core goals.",
        "category": "Security"
      },
      {
        "id": "s1-2",
        "term": "Malware",
        "summary": "Malicious software: viruses, worms, trojans, ransomware.",
        "category": "Security"
      },
      {
        "id": "s1-3",
        "term": "Phishing",
        "summary": "Tricking users into revealing credentials via fake messages.",
        "category": "Security"
      },
      {
        "id": "s1-4",
        "term": "DDoS Attack",
        "summary": "Overwhelms a service with floods of traffic to take it down.",
        "category": "Security"
      },
      {
        "id": "s1-5",
        "term": "Man-in-the-Middle (MITM)",
        "summary": "An attacker secretly intercepts or relays communication.",
        "category": "Security"
      },
      {
        "id": "s1-6",
        "term": "Firewalls, IDS/IPS, VPN",
        "summary": "Network security's defensive toolkit.",
        "category": "Security"
      },
      {
        "id": "s1-7",
        "term": "OWASP Top 10",
        "summary": "The most critical web application security risks.",
        "category": "Security"
      },
      {
        "id": "s1-8",
        "term": "MFA & Least Privilege",
        "summary": "Identity hardening: multiple factors and minimum access.",
        "category": "Security"
      }
    ],
    "quiz": [
      {
        "question": "Protecting data from unauthorized modification is which CIA goal?",
        "options": [
          "Confidentiality",
          "Integrity",
          "Availability",
          "Authentication"
        ]
      },
      {
        "question": "Ransomware is malware that:",
        "options": [
          "Steals cookies",
          "Encrypts files and demands payment",
          "Spams emails",
          "Speeds up the CPU"
        ]
      },
      {
        "question": "A DDoS attack targets which CIA goal?",
        "options": [
          "Confidentiality",
          "Integrity",
          "Availability",
          "All equally"
        ]
      },
      {
        "question": "TLS and certificate validation primarily prevent:",
        "options": [
          "DDoS",
          "Man-in-the-Middle attacks",
          "Phishing emails",
          "Ransomware"
        ]
      },
      {
        "question": "Least privilege means a user gets:",
        "options": [
          "Full admin rights",
          "Only the minimum access needed",
          "No access by default to anything",
          "Permanent access"
        ]
      },
      {
        "question": "MFA protects accounts mainly by:",
        "options": [
          "Longer passwords",
          "Requiring a second factor beyond the password",
          "Locking after one login",
          "Hiding usernames"
        ]
      }
    ]
  },
  {
    "id": "cryptography-essentials",
    "number": "S2",
    "title": "Cryptography Essentials",
    "subtitle": "Symmetric/asymmetric encryption, hashing, TLS, PKI",
    "category": "Security",
    "level": "Advanced",
    "icon": "Lock",
    "concepts": [
      {
        "id": "s2-1",
        "term": "Symmetric Encryption",
        "summary": "One key encrypts and decrypts — fast (AES).",
        "category": "Security"
      },
      {
        "id": "s2-2",
        "term": "Asymmetric Encryption",
        "summary": "A public/private key pair — secure exchange (RSA).",
        "category": "Security"
      },
      {
        "id": "s2-3",
        "term": "Hashing",
        "summary": "A one-way fingerprint of data (SHA-256, bcrypt).",
        "category": "Security"
      },
      {
        "id": "s2-4",
        "term": "SSL/TLS",
        "summary": "Secures web traffic with encrypted connections.",
        "category": "Security"
      },
      {
        "id": "s2-5",
        "term": "PKI & Certificates",
        "summary": "A CA issues certs binding keys to identities.",
        "category": "Security"
      },
      {
        "id": "s2-6",
        "term": "Digital Signatures",
        "summary": "Prove a message's authenticity and integrity.",
        "category": "Security"
      },
      {
        "id": "s2-7",
        "term": "Key Exchange (Diffie-Hellman)",
        "summary": "Two parties agree on a shared secret over a public channel.",
        "category": "Security"
      },
      {
        "id": "s2-8",
        "term": "Salt & Password Storage",
        "summary": "Random salt + slow hash to safely store passwords.",
        "category": "Security"
      }
    ],
    "quiz": [
      {
        "question": "Symmetric encryption uses:",
        "options": [
          "A public/private key pair",
          "One shared secret key",
          "No key at all",
          "A hash"
        ]
      },
      {
        "question": "Asymmetric encryption is mainly used to:",
        "options": [
          "Encrypt large files at rest",
          "Securely exchange a symmetric key",
          "Hash passwords",
          "Compress data"
        ]
      },
      {
        "question": "A hash function is:",
        "options": [
          "Reversible with the key",
          "One-way and deterministic",
          "The same as encryption",
          "Random each time"
        ]
      },
      {
        "question": "HTTPS is HTTP plus:",
        "options": [
          "TLS encryption",
          "A faster server",
          "More bandwidth",
          "A firewall"
        ]
      },
      {
        "question": "A digital signature provides:",
        "options": [
          "Only confidentiality",
          "Authentication and integrity",
          "Availability",
          "Compression"
        ]
      },
      {
        "question": "Why add a salt when hashing passwords?",
        "options": [
          "To make them longer",
          "To defeat rainbow tables and identical-password detection",
          "To encrypt them",
          "To speed up hashing"
        ]
      }
    ]
  },
  {
    "id": "devops-automation",
    "number": "D1",
    "title": "DevOps & Automation",
    "subtitle": "Git, CI/CD pipelines, Infrastructure as Code, monitoring",
    "category": "Cloud",
    "level": "Advanced",
    "icon": "GitBranch",
    "concepts": [
      {
        "id": "d1-1",
        "term": "Git & Version Control",
        "summary": "Track every code change and collaborate via branches.",
        "category": "Cloud"
      },
      {
        "id": "d1-2",
        "term": "CI — Continuous Integration",
        "summary": "Auto build and test code on every commit.",
        "category": "Cloud"
      },
      {
        "id": "d1-3",
        "term": "CD — Continuous Delivery/Deployment",
        "summary": "Automatically release tested changes to production.",
        "category": "Cloud"
      },
      {
        "id": "d1-4",
        "term": "CI/CD Pipeline",
        "summary": "The automated stages: commit → build → test → deploy → release.",
        "category": "Cloud"
      },
      {
        "id": "d1-5",
        "term": "Infrastructure as Code",
        "summary": "Define cloud resources declaratively (Terraform, CloudFormation).",
        "category": "Cloud"
      },
      {
        "id": "d1-6",
        "term": "Automated Testing",
        "summary": "Unit, integration, and e2e tests run in the pipeline.",
        "category": "Cloud"
      },
      {
        "id": "d1-7",
        "term": "Monitoring & Observability",
        "summary": "CloudWatch, Azure Monitor, Prometheus track system health.",
        "category": "Cloud"
      },
      {
        "id": "d1-8",
        "term": "GitOps",
        "summary": "Declarative infra deployed automatically from a Git repo.",
        "category": "Cloud"
      }
    ],
    "quiz": [
      {
        "question": "CI runs on every commit to:",
        "options": [
          "Deploy to production",
          "Auto build and test the code",
          "Write documentation",
          "Provision servers"
        ]
      },
      {
        "question": "Continuous Deployment means:",
        "options": [
          "Releases happen manually",
          "Tested changes auto-release to production",
          "Code is never tested",
          "Infra is manual"
        ]
      },
      {
        "question": "Infrastructure as Code lets you:",
        "options": [
          "Click through the console faster",
          "Define resources as versioned, reproducible code",
          "Skip testing",
          "Avoid Git"
        ]
      },
      {
        "question": "A test failure in a CI/CD pipeline should:",
        "options": [
          "Deploy anyway",
          "Block promotion to the next stage",
          "Be ignored",
          "Delete the code"
        ]
      },
      {
        "question": "GitOps uses what as the source of truth?",
        "options": [
          "The live servers",
          "A Git repository",
          "A wiki page",
          "Email"
        ]
      },
      {
        "question": "Monitoring primarily helps you:",
        "options": [
          "Write code faster",
          "Detect problems before users do",
          "Reduce code size",
          "Skip CI"
        ]
      }
    ]
  },
  {
    "id": "advanced-cybersecurity-soc",
    "number": "S3",
    "title": "Advanced Cybersecurity & SOC",
    "subtitle": "Pentesting, ethical hacking, SOC, incident response, red/blue teams",
    "category": "Security",
    "level": "Expert",
    "icon": "ShieldCheck",
    "concepts": [
      {
        "id": "s3-1",
        "term": "Penetration Testing",
        "summary": "Authorized simulated attacks to find exploitable weaknesses.",
        "category": "Security"
      },
      {
        "id": "s3-2",
        "term": "Ethical Hacking",
        "summary": "Offensive security skills used legally to improve defenses.",
        "category": "Security"
      },
      {
        "id": "s3-3",
        "term": "Metasploit & Burp Suite",
        "summary": "Industry-standard pentest frameworks.",
        "category": "Security"
      },
      {
        "id": "s3-4",
        "term": "SOC (Security Operations Center)",
        "summary": "A team that monitors and responds to threats 24/7.",
        "category": "Security"
      },
      {
        "id": "s3-5",
        "term": "Threat Hunting",
        "summary": "Proactively searching for threats that evaded detection.",
        "category": "Security"
      },
      {
        "id": "s3-6",
        "term": "Incident Response",
        "summary": "A structured process: detect → contain → eradicate → recover → learn.",
        "category": "Security"
      },
      {
        "id": "s3-7",
        "term": "Red Team vs Blue Team",
        "summary": "Red attacks; Blue defends — simulated adversarial exercises.",
        "category": "Security"
      },
      {
        "id": "s3-8",
        "term": "Zero Trust Architecture",
        "summary": "Never trust, always verify — no implicit network trust.",
        "category": "Security"
      }
    ],
    "quiz": [
      {
        "question": "A black-box pentest is one where the tester:",
        "options": [
          "Has full internal knowledge",
          "Has no prior inside information",
          "Is unauthorized",
          "Only checks documentation"
        ]
      },
      {
        "question": "Burp Suite is primarily used to test:",
        "options": [
          "Network cabling",
          "Web application security",
          "Disk encryption",
          "Physical locks"
        ]
      },
      {
        "question": "A SOC's main purpose is to:",
        "options": [
          "Write app code",
          "Monitor and respond to threats 24/7",
          "Install hardware",
          "Manage billing"
        ]
      },
      {
        "question": "Threat hunting differs from monitoring because it:",
        "options": [
          "Waits for alerts",
          "Proactively searches for undetected threats",
          "Only checks logs after an outage",
          "Is fully automated"
        ]
      },
      {
        "question": "Which is the correct IR sequence?",
        "options": [
          "Recover → contain → detect",
          "Detect → contain → eradicate → recover → learn",
          "Eradicate → detect → contain",
          "Contain → learn → eradicate"
        ]
      },
      {
        "question": "Zero Trust is best summarized as:",
        "options": [
          "Trust the internal network",
          "Never trust, always verify",
          "Trust but verify once",
          "Trust authenticated devices forever"
        ]
      }
    ]
  },
  {
    "id": "system-design-reliability",
    "number": "A1",
    "title": "System Design & Reliability",
    "subtitle": "Distributed systems, observability, SLAs, chaos engineering",
    "category": "Cloud",
    "level": "Expert",
    "icon": "Workflow",
    "concepts": [
      {
        "id": "a1-1",
        "term": "Distributed Systems",
        "summary": "Multiple networked computers cooperating as one system.",
        "category": "Cloud"
      },
      {
        "id": "a1-2",
        "term": "Microservices Architecture",
        "summary": "Small independent services, each owning one capability.",
        "category": "Cloud"
      },
      {
        "id": "a1-3",
        "term": "Event-Driven Systems",
        "summary": "Services react to events instead of direct synchronous calls.",
        "category": "Cloud"
      },
      {
        "id": "a1-4",
        "term": "API Design",
        "summary": "Designing clear, stable contracts between services (REST, gRPC).",
        "category": "Cloud"
      },
      {
        "id": "a1-5",
        "term": "Observability",
        "summary": "Logs, metrics, and traces to understand running systems.",
        "category": "Cloud"
      },
      {
        "id": "a1-6",
        "term": "SLA, SLO, SLI",
        "summary": "Reliability targets and how they're measured.",
        "category": "Cloud"
      },
      {
        "id": "a1-7",
        "term": "Chaos Engineering",
        "summary": "Deliberately injecting failures to test resilience.",
        "category": "Cloud"
      },
      {
        "id": "a1-8",
        "term": "Scalability Patterns",
        "summary": "Caching, sharding, and queues to handle load.",
        "category": "Cloud"
      }
    ],
    "quiz": [
      {
        "question": "A core challenge of distributed systems is:",
        "options": [
          "Lack of scalability",
          "Handling partial failures and network issues",
          "Too few languages",
          "No remote access"
        ]
      },
      {
        "question": "Event-driven systems primarily offer:",
        "options": [
          "Simpler debugging",
          "Loose coupling and independent scaling",
          "Strong immediate consistency",
          "Fewer moving parts"
        ]
      },
      {
        "question": "The \"three pillars\" of observability are:",
        "options": [
          "Logs, metrics, traces",
          "CPU, RAM, disk",
          "REST, gRPC, GraphQL",
          "Red, blue, purple teams"
        ]
      },
      {
        "question": "An SLO is:",
        "options": [
          "An external contract with penalties",
          "Your internal reliability target",
          "A single measurement",
          "A type of cache"
        ]
      },
      {
        "question": "Chaos engineering means:",
        "options": [
          "Random production reboots to annoy users",
          "Controlled failure injection to test resilience",
          "Skipping tests",
          "Deleting backups"
        ]
      },
      {
        "question": "Sharding is a technique to:",
        "options": [
          "Cache results",
          "Split a database across nodes by key",
          "Queue background jobs",
          "Encrypt traffic"
        ]
      }
    ]
  },
  {
    "id": "cloud-data-analytics",
    "number": "C7",
    "title": "Cloud Data & Analytics",
    "subtitle": "Warehouses, lakes, streaming, ETL/ELT, and BI platforms",
    "category": "Storage",
    "level": "Advanced",
    "icon": "BarChart3",
    "concepts": [
      {
        "id": "cda-1",
        "term": "Data Warehouse",
        "summary": "Structured, queried analytics store optimized for BI.",
        "category": "Storage"
      },
      {
        "id": "cda-2",
        "term": "Data Lake",
        "summary": "Raw, schema-on-read store for big data.",
        "category": "Storage"
      },
      {
        "id": "cda-3",
        "term": "Data Lakehouse",
        "summary": "Warehouse features on top of lake storage.",
        "category": "Storage"
      },
      {
        "id": "cda-4",
        "term": "ETL vs ELT",
        "summary": "Extract-Transform-Load vs Extract-Load-Transform.",
        "category": "Storage"
      },
      {
        "id": "cda-5",
        "term": "Batch vs Streaming",
        "summary": "Scheduled bulk processing vs continuous event processing.",
        "category": "Storage"
      },
      {
        "id": "cda-6",
        "term": "Streaming Analytics",
        "summary": "Processing continuous data in motion.",
        "category": "Storage"
      },
      {
        "id": "cda-7",
        "term": "BI & Visualization",
        "summary": "Dashboards that turn data into decisions.",
        "category": "Storage"
      },
      {
        "id": "cda-8",
        "term": "Data Mesh",
        "summary": "Domain ownership of data products instead of a central lake.",
        "category": "Storage"
      },
      {
        "id": "cda-9",
        "term": "Partitioning & Pruning",
        "summary": "Splitting large datasets to speed up queries.",
        "category": "Storage"
      },
      {
        "id": "cda-10",
        "term": "Observability for Data",
        "summary": "Freshness, volume, quality, and lineage.",
        "category": "Storage"
      }
    ],
    "quiz": [
      {
        "question": "A warehouse is mainly optimized for:",
        "options": [
          "Unlimited raw byte storage",
          "Structured BI queries",
          "Fast VM boot",
          "Image hosting"
        ]
      },
      {
        "question": "Schema-on-read describes:",
        "options": [
          "A warehouse",
          "A data lake",
          "A CDN",
          "A firewall"
        ]
      },
      {
        "question": "ELT differs from ETL by:",
        "options": [
          "Using only Java",
          "Loading first then transforming",
          "Never loading data",
          "Being slower by design"
        ]
      },
      {
        "question": "Batch processing is best for:",
        "options": [
          "Live fraud detection",
          "Scheduled historical reports",
          "Random chat messages",
          "DNS lookups"
        ]
      },
      {
        "question": "Partition pruning helps by:",
        "options": [
          "Encrypting files",
          "Skipping irrelevant partitions in queries",
          "Increasing storage cost",
          "Lowering CPU clock"
        ]
      },
      {
        "question": "A core data-mesh idea is:",
        "options": [
          "One central team owns all pipelines",
          "Domain teams own data as products",
          "Store everything in SQL",
          "Avoid schemas entirely"
        ]
      },
      {
        "question": "Freshness monitoring in data ops answers:",
        "options": [
          "How large the disk is",
          "Whether data is current",
          "How encrypted the data is",
          "Which user edited the table"
        ]
      }
    ]
  },
  {
    "id": "cloud-monitoring-observability",
    "number": "C8",
    "title": "Cloud Monitoring & Observability",
    "subtitle": "Metrics, logs, traces, alerts, and production incident response",
    "category": "Cloud",
    "level": "Advanced",
    "icon": "Activity",
    "concepts": [
      {
        "id": "cmo-1",
        "term": "Monitoring vs Observability",
        "summary": "Monitoring watches known metrics; observability asks new questions.",
        "category": "Cloud"
      },
      {
        "id": "cmo-2",
        "term": "Metrics",
        "summary": "Numeric time-series data about system behavior.",
        "category": "Cloud"
      },
      {
        "id": "cmo-3",
        "term": "Logs",
        "summary": "Timestamped event records from apps and infrastructure.",
        "category": "Cloud"
      },
      {
        "id": "cmo-4",
        "term": "Distributed Tracing",
        "summary": "Follows a request across services end to end.",
        "category": "Cloud"
      },
      {
        "id": "cmo-5",
        "term": "Alerting & Paging",
        "summary": "Notify humans when systems need attention.",
        "category": "Cloud"
      },
      {
        "id": "cmo-6",
        "term": "SLI / SLO / SLA & Error Budgets",
        "summary": "Reliability targets and how to spend them.",
        "category": "Cloud"
      },
      {
        "id": "cmo-7",
        "term": "Synthetic Probes & Canaries",
        "summary": "Scheduled fake traffic that tests real availability.",
        "category": "Cloud"
      },
      {
        "id": "cmo-8",
        "term": "Runbooks & Incident Response",
        "summary": "Prepared response steps for fast, calm incident handling.",
        "category": "Cloud"
      },
      {
        "id": "cmo-9",
        "term": "CloudWatch / Azure Monitor / GCP Monitoring",
        "summary": "Native provider observability stacks.",
        "category": "Cloud"
      },
      {
        "id": "cmo-10",
        "term": "OpenTelemetry (OTel)",
        "summary": "Vendor-neutral instrumentation standard.",
        "category": "Cloud"
      }
    ],
    "quiz": [
      {
        "question": "Observability differs from monitoring in that:",
        "options": [
          "It ignores metrics",
          "It helps investigate unforeseen failures",
          "It never uses logs",
          "It measures disk space"
        ]
      },
      {
        "question": "A trace ID is used to:",
        "options": [
          "Encrypt logs",
          "Follow one request across services",
          "Replace passwords",
          "Delete old data"
        ]
      },
      {
        "question": "The RED method focuses on:",
        "options": [
          "Disk and network",
          "Request-focused metrics",
          "OS boot steps",
          "User permissions"
        ]
      },
      {
        "question": "A good alert should be:",
        "options": [
          "Fired every minute for everything",
          "Actionable with a clear next step",
          "Sent to as many people as possible",
          "Written in plain text only"
        ]
      },
      {
        "question": "Canary releases are used to:",
        "options": [
          "Delete logs automatically",
          "Catch regressions before full rollout",
          "Encrypt databases",
          "Replace VLANs"
        ]
      },
      {
        "question": "An error budget is the gap between:",
        "options": [
          "RTO and RPO",
          "A realistic SLO and 100%",
          "Backup size and disk size",
          "CPU and memory"
        ]
      },
      {
        "question": "OpenTelemetry is best described as:",
        "options": [
          "A cloud vendor",
          "A vendor-neutral instrumentation standard",
          "A password manager",
          "A video codec"
        ]
      }
    ]
  },
  {
    "id": "cloud-governance-compliance",
    "number": "S2",
    "title": "Cloud Governance & Compliance",
    "subtitle": "Policy-as-Code, audit, compliance frameworks, and posture management",
    "category": "Security",
    "level": "Advanced",
    "icon": "ShieldCheck",
    "concepts": [
      {
        "id": "cgc-1",
        "term": "Cloud Governance",
        "summary": "Policies, controls, and reviews across accounts and services.",
        "category": "Cloud"
      },
      {
        "id": "cgc-2",
        "term": "Policy-as-Code",
        "summary": "Machine-readable guardrails evaluated on every change.",
        "category": "Cloud"
      },
      {
        "id": "cgc-3",
        "term": "CSPM",
        "summary": "Cloud Security Posture Management — finds misconfigurations continuously.",
        "category": "Cloud"
      },
      {
        "id": "cgc-4",
        "term": "SOC 2 & ISO 27001",
        "summary": "Audited certifications for security and trust.",
        "category": "Cloud"
      },
      {
        "id": "cgc-5",
        "term": "PCI DSS & HIPAA",
        "summary": "Sector-specific compliance for payments and healthcare.",
        "category": "Cloud"
      },
      {
        "id": "cgc-6",
        "term": "Cost Governance & Budgets",
        "summary": "Visibility, accountability, and enforced spend limits.",
        "category": "Cloud"
      },
      {
        "id": "cgc-7",
        "term": "Audit Logging & Forensics",
        "summary": "Immutable records for investigation and compliance.",
        "category": "Cloud"
      },
      {
        "id": "cgc-8",
        "term": "Data Residency & Sovereignty",
        "summary": "Controlling where data is stored and processed.",
        "category": "Cloud"
      },
      {
        "id": "cgc-9",
        "term": "IAM Permission Boundaries",
        "summary": "Delegated admin without runaway privilege.",
        "category": "Cloud"
      },
      {
        "id": "cgc-10",
        "term": "Access Reviews & Joiner/Mover/Leaver",
        "summary": "Continuous entitlement hygiene for identity lifecycle.",
        "category": "Cloud"
      }
    ],
    "quiz": [
      {
        "question": "Policy-as-Code is valuable because it makes policies:",
        "options": [
          "Hard to review",
          "Versioned and testable",
          "Optional in production",
          "Stored in PDFs"
        ]
      },
      {
        "question": "CSPM primarily:",
        "options": [
          "Tracks cloud spending",
          "Scans for misconfigurations",
          "Replaces IAM",
          "Deletes logs"
        ]
      },
      {
        "question": "SOC 2 is mainly important for:",
        "options": [
          "Network cabling",
          "Trust/compliance evidence",
          "CPU benchmarks",
          "DNS resolution"
        ]
      },
      {
        "question": "Audit logs are most valuable during:",
        "options": [
          "Normal operations only",
          "Incident investigation and audits",
          "Code formatting",
          "Load balancing"
        ]
      },
      {
        "question": "Data residency controls:",
        "options": [
          "Increase cache sizes",
          "Restrict geographic storage/processing locations",
          "Change CPU cores",
          "Speed up DNS"
        ]
      },
      {
        "question": "Permission boundaries help when:",
        "options": [
          "You want unlimited admin",
          "You delegate admin but want a permission cap",
          "You remove all policies",
          "You use passwords only"
        ]
      },
      {
        "question": "Continuous access reviews reduce risk from:",
        "options": [
          "Fast VM boot",
          "Stale entitlements from role changes",
          "Long passwords",
          "TCP retransmits"
        ]
      }
    ]
  },
  {
    "id": "cloud-dns-cdn",
    "number": "N3",
    "title": "Cloud DNS & CDN",
    "subtitle": "Domain resolution, routing policies, edge caching, and global delivery",
    "category": "Networking",
    "level": "Intermediate",
    "icon": "Globe",
    "concepts": [
      {
        "id": "cdn-1",
        "term": "DNS Hierarchy",
        "summary": "Root → TLD → authoritative resolution chain.",
        "category": "Networking"
      },
      {
        "id": "cdn-2",
        "term": "Record Types",
        "summary": "A, AAAA, CNAME, MX, TXT, NS, and when to use them.",
        "category": "Networking"
      },
      {
        "id": "cdn-3",
        "term": "Cloud DNS",
        "summary": "Managed authoritative and recursive DNS services.",
        "category": "Networking"
      },
      {
        "id": "cdn-4",
        "term": "Routing Policies",
        "summary": "Simple, weighted, latency, geolocation, failover.",
        "category": "Networking"
      },
      {
        "id": "cdn-5",
        "term": "CDN",
        "summary": "Caches content at edge locations near users.",
        "category": "Networking"
      },
      {
        "id": "cdn-6",
        "term": "Edge Computing",
        "summary": "Running code closer to users at CDN/edge nodes.",
        "category": "Networking"
      },
      {
        "id": "cdn-7",
        "term": "Cache Layers",
        "summary": "Browser, CDN, reverse proxy, and origin cache.",
        "category": "Networking"
      },
      {
        "id": "cdn-8",
        "term": "DDoS Protection & WAF",
        "summary": "Edge-layer filtering before traffic hits origin.",
        "category": "Networking"
      },
      {
        "id": "cdn-9",
        "term": "DNSSEC",
        "summary": "Cryptographic signing to prevent DNS spoofing.",
        "category": "Networking"
      },
      {
        "id": "cdn-10",
        "term": "Service Discovery",
        "summary": "How services find each other in dynamic environments.",
        "category": "Networking"
      }
    ],
    "quiz": [
      {
        "question": "DNS resolution order begins at:",
        "options": [
          "The TLD",
          "Root servers",
          "The local cache only",
          "The ISP email server"
        ]
      },
      {
        "question": "A CNAME record is used to:",
        "options": [
          "Map a domain to an IP",
          "Alias one name to another",
          "Store SPF text",
          "Route email"
        ]
      },
      {
        "question": "Latency-based routing selects the region with:",
        "options": [
          "Lowest cost",
          "Lowest network latency to the client",
          "Most servers",
          "Latest timestamp"
        ]
      },
      {
        "question": "A CDN improves performance mainly by:",
        "options": [
          "Increasing origin CPU",
          "Serving cached content from nearby edge locations",
          "Removing TLS",
          "Blocking all bots"
        ]
      },
      {
        "question": "DNSSEC helps prevent:",
        "options": [
          "High TTLs",
          "DNS spoofing and cache poisoning",
          "IPv6 adoption",
          "Email spam"
        ]
      },
      {
        "question": "Edge compute is valuable because it:",
        "options": [
          "Replaces databases",
          "Runs logic near users for lower latency",
          "Removes DNS entirely",
          "Disables TLS"
        ]
      }
    ]
  },
  {
    "id": "edge-networking-wan",
    "number": "N4",
    "title": "Edge Networking & WAN",
    "subtitle": "SD-WAN, SASE, VPN, branch connectivity, and WAN optimization",
    "category": "Networking",
    "level": "Advanced",
    "icon": "Network",
    "concepts": [
      {
        "id": "enw-1",
        "term": "WAN",
        "summary": "A network connecting geographically separated sites.",
        "category": "Networking"
      },
      {
        "id": "enw-2",
        "term": "MPLS",
        "summary": "Carrier-backed private paths with QoS guarantees.",
        "category": "Networking"
      },
      {
        "id": "enw-3",
        "term": "SD-WAN",
        "summary": "Software-defined WAN overlay with dynamic path selection.",
        "category": "Networking"
      },
      {
        "id": "enw-4",
        "term": "SASE",
        "summary": "Secure Access Service Edge — networking and security merged.",
        "category": "Networking"
      },
      {
        "id": "enw-5",
        "term": "VPN",
        "summary": "Encrypted tunnel over untrusted networks.",
        "category": "Networking"
      },
      {
        "id": "enw-6",
        "term": "Zero Trust Network Access",
        "summary": "Identity-based access instead of network trust.",
        "category": "Networking"
      },
      {
        "id": "enw-7",
        "term": "WAN Optimization",
        "summary": "Techniques that improve throughput and latency over constrained links.",
        "category": "Networking"
      },
      {
        "id": "enw-8",
        "term": "5G & Private LTE",
        "summary": "Cellular-grade connectivity for enterprise and IoT.",
        "category": "Networking"
      },
      {
        "id": "enw-9",
        "term": "Branch Architecture",
        "summary": "Hub-and-spoke vs full-mesh vs hybrid.",
        "category": "Networking"
      },
      {
        "id": "enw-10",
        "term": "Network Observability for WAN",
        "summary": "Flow data, synthetic tests, and path intelligence.",
        "category": "Networking"
      }
    ],
    "quiz": [
      {
        "question": "SD-WAN primarily improves WAN operations by:",
        "options": [
          "Removing all security",
          "Abstracting multiple links and selecting paths dynamically",
          "Replacing DNS",
          "Using only satellite links"
        ]
      },
      {
        "question": "SASE combines:",
        "options": [
          "Storage and compute",
          "WAN and cloud security",
          "Email and DNS",
          "Physical cabling and Wi-Fi"
        ]
      },
      {
        "question": "ZTNA differs from VPN because it:",
        "options": [
          "Grants full network access always",
          "Grants per-app access after identity checks",
          "Disables TLS",
          "Uses only MPLS"
        ]
      },
      {
        "question": "MPLS is best known for:",
        "options": [
          "Wi-Fi coverage",
          "Carrier-backed private paths with QoS",
          "DNS only",
          "Blocking all traffic"
        ]
      },
      {
        "question": "WAN optimization helps with:",
        "options": [
          "Faster link-layer throughput and latency",
          "Removing all firewalls",
          "Replacing compute",
          "Disabling IPv6"
        ]
      },
      {
        "question": "A site-to-site VPN typically uses:",
        "options": [
          "SSL only",
          "IPsec at Layer 3",
          "HTTP only",
          "DNS tunneling exclusively"
        ]
      }
    ]
  },
  {
    "id": "it-project-data-analytics",
    "number": "F2",
    "title": "IT Project & Data Analytics",
    "subtitle": "Project delivery, requirement analysis, data-driven decisions, and reporting",
    "category": "Cloud",
    "level": "Beginner",
    "icon": "BarChart3",
    "concepts": [
      {
        "id": "f2-1",
        "term": "Project Lifecycle",
        "summary": "From initiation to closeout.",
        "category": "Cloud"
      },
      {
        "id": "f2-2",
        "term": "Requirements Gathering",
        "summary": "Translating business needs into technical deliverables.",
        "category": "Cloud"
      },
      {
        "id": "f2-3",
        "term": "Agile vs Waterfall",
        "summary": "Iterative flexible delivery vs sequential fixed delivery.",
        "category": "Cloud"
      },
      {
        "id": "f2-4",
        "term": "Stakeholder Management",
        "summary": "Communicating with everyone who influences or is affected.",
        "category": "Cloud"
      },
      {
        "id": "f2-5",
        "term": "Risk & Issue Management",
        "summary": "Tracking what might happen and what is happening now.",
        "category": "Cloud"
      },
      {
        "id": "f2-6",
        "term": "Data Quality",
        "summary": "Accuracy, completeness, consistency, and timeliness.",
        "category": "Cloud"
      },
      {
        "id": "f2-7",
        "term": "Analytics Maturity",
        "summary": "From descriptive to prescriptive analytics.",
        "category": "Cloud"
      },
      {
        "id": "f2-8",
        "term": "KPI & Dashboard Design",
        "summary": "Measures and visualizations that drive decisions.",
        "category": "Cloud"
      },
      {
        "id": "f2-9",
        "term": "A/B Testing & Experimentation",
        "summary": "Comparing variants to measure real impact.",
        "category": "Cloud"
      },
      {
        "id": "f2-10",
        "term": "Reporting & Storytelling",
        "summary": "Presenting data so humans can act on it.",
        "category": "Cloud"
      }
    ],
    "quiz": [
      {
        "question": "The IT project phase where you define scope and schedule is:",
        "options": [
          "Initiation",
          "Planning",
          "Closeout",
          "Monitoring"
        ]
      },
      {
        "question": "Functional requirements describe:",
        "options": [
          "Server color",
          "What the system must do",
          "Budget limits",
          "Office location"
        ]
      },
      {
        "question": "Agile delivery is best when:",
        "options": [
          "Requirements are fixed forever",
          "Requirements are expected to change",
          "There is no testing",
          "There is no user feedback"
        ]
      },
      {
        "question": "A risk differs from an issue because a risk is:",
        "options": [
          "Always urgent",
          "A potential future problem",
          "Always technical",
          "Recorded after it occurs"
        ]
      },
      {
        "question": "Prescriptive analytics primarily:",
        "options": [
          "Summarizes past data",
          "Recommends actions based on models",
          "Collects logs",
          "Draws diagrams"
        ]
      },
      {
        "question": "A/B testing works best when:",
        "options": [
          "You test many changes at once",
          "You isolate one change and compare groups",
          "You ignore statistics",
          "You never document outcomes"
        ]
      }
    ]
  },
  {
    "id": "linux-unix-fundamentals",
    "number": "L1",
    "title": "Linux & Unix Fundamentals",
    "subtitle": "Command line, filesystem, permissions, processes, and shell scripting",
    "category": "OS",
    "level": "Intermediate",
    "icon": "Terminal",
    "concepts": [
      {
        "id": "l1-1",
        "term": "Shell",
        "summary": "The command interpreter between you and the kernel.",
        "category": "OS"
      },
      {
        "id": "l1-2",
        "term": "Filesystem Hierarchy",
        "summary": "Standard Linux directory layout.",
        "category": "OS"
      },
      {
        "id": "l1-3",
        "term": "Permissions & Ownership",
        "summary": "Read/write/execute for owner/group/others.",
        "category": "OS"
      },
      {
        "id": "l1-4",
        "term": "Users, Groups, sudo",
        "summary": "Identity, membership, and privilege delegation.",
        "category": "OS"
      },
      {
        "id": "l1-5",
        "term": "Processes & Signals",
        "summary": "Running programs and how to talk to them.",
        "category": "OS"
      },
      {
        "id": "l1-6",
        "term": "Pipes & Redirection",
        "summary": "Connecting commands and controlling input/output.",
        "category": "OS"
      },
      {
        "id": "l1-7",
        "term": "Text Tools",
        "summary": "grep, sed, awk, cut, sort, uniq, xargs.",
        "category": "OS"
      },
      {
        "id": "l1-8",
        "term": "Package Management",
        "summary": "Installing and updating software.",
        "category": "OS"
      },
      {
        "id": "l1-9",
        "term": "Systemd & Services",
        "summary": "Modern init system managing services and boot.",
        "category": "OS"
      },
      {
        "id": "l1-10",
        "term": "SSH & Remote Management",
        "summary": "Secure remote shell and key-based auth.",
        "category": "Cloud"
      }
    ],
    "quiz": [
      {
        "question": "The Linux shell primarily:",
        "options": [
          "Manages hardware drivers",
          "Interprets user commands for the kernel",
          "Compiles programs",
          "Stores passwords"
        ]
      },
      {
        "question": "chmod 755 grants:",
        "options": [
          "Owner read/write only",
          "Owner full access; group and others read/execute",
          "Everyone full access",
          "No permissions at all"
        ]
      },
      {
        "question": "Which command lists running processes?",
        "options": [
          "ls",
          "ps",
          "cat",
          "mount"
        ]
      },
      {
        "question": "Piping with | sends:",
        "options": [
          "Files to printers",
          "One command stdout into another stdin",
          "Emails to users",
          "Packets to routers"
        ]
      },
      {
        "question": "apt is used on:",
        "options": [
          "Windows",
          "Debian/Ubuntu",
          "Red Hat",
          "Alpine"
        ]
      },
      {
        "question": "To stop a process gracefully:",
        "options": [
          "Use kill -9",
          "Use kill without -9",
          "Use echo",
          "Use reboot"
        ]
      }
    ]
  },
  {
    "id": "python-automation-programming",
    "number": "L2",
    "title": "Python for Automation & Programming",
    "subtitle": "Scripting, libraries, APIs, data handling, and practical automation",
    "category": "Programming",
    "level": "Intermediate",
    "icon": "Code2",
    "concepts": [
      {
        "id": "py-1",
        "term": "Python Basics",
        "summary": "Variables, control flow, functions, and data structures.",
        "category": "Programming"
      },
      {
        "id": "py-2",
        "term": "Scripting vs Programs",
        "summary": "Short automation scripts vs larger applications.",
        "category": "Programming"
      },
      {
        "id": "py-3",
        "term": "File I/O & Paths",
        "summary": "Reading/writing files and handling paths safely.",
        "category": "Programming"
      },
      {
        "id": "py-4",
        "term": "Requests & APIs",
        "summary": "Consuming REST APIs with HTTP verbs and auth.",
        "category": "Programming"
      },
      {
        "id": "py-5",
        "term": "Parsing & Scraping",
        "summary": "Extract data from HTML, JSON, XML, and logs.",
        "category": "Programming"
      },
      {
        "id": "py-6",
        "term": "Automation with OS",
        "summary": "Running commands, scheduling jobs, and watching files.",
        "category": "Programming"
      },
      {
        "id": "py-7",
        "term": "Data Handling",
        "summary": "Pandas, lists/dicts, filtering, grouping.",
        "category": "Programming"
      },
      {
        "id": "py-8",
        "term": "Testing & Debugging",
        "summary": "pytest, logging, exceptions, tracebacks.",
        "category": "Programming"
      },
      {
        "id": "py-9",
        "term": "Virtual Envs & Packaging",
        "summary": "Isolated dependencies and project structure.",
        "category": "Programming"
      },
      {
        "id": "py-10",
        "term": "Security & Safety",
        "summary": "Secrets, input validation, injection risks.",
        "category": "Security"
      }
    ],
    "quiz": [
      {
        "question": "Python uses indentation to:",
        "options": [
          "Speed up parsing",
          "Define code blocks",
          "Compile to binary",
          "Encrypt data"
        ]
      },
      {
        "question": "pathlib is mainly for:",
        "options": [
          "Network routing",
          "Cross-platform filesystem paths",
          "HTTP requests",
          "GUI automation"
        ]
      },
      {
        "question": "requests is commonly used for:",
        "options": [
          "Database queries",
          "HTTP/API calls",
          "Image generation",
          "Process scheduling"
        ]
      },
      {
        "question": "A virtual environment gives you:",
        "options": [
          "Root access to hardware",
          "Isolated Python dependencies per project",
          "Faster internet",
          "Automatic backups"
        ]
      },
      {
        "question": "subprocess.run is preferred over os.system because it:",
        "options": [
          "Is always faster",
          "Is safer and supports timeouts/capture",
          "Requires no Python",
          "Encrypts output"
        ]
      },
      {
        "question": "Hardcoded secrets in scripts create:",
        "options": [
          "Faster execution",
          "High-blast-radius credential exposure",
          "Better logging",
          "Smaller files"
        ]
      }
    ]
  },
  {
    "id": "kubernetes-container-orchestration",
    "number": "K1",
    "title": "Kubernetes & Container Orchestration",
    "subtitle": "Clusters, pods, services, deployments, ingress, and Helm",
    "category": "Cloud",
    "level": "Advanced",
    "icon": "Container",
    "concepts": [
      {
        "id": "k8-1",
        "term": "Container",
        "summary": "Lightweight process isolation with bundled dependencies.",
        "category": "Cloud"
      },
      {
        "id": "k8-2",
        "term": "Pod",
        "summary": "The smallest Kubernetes unit: one or more containers.",
        "category": "Cloud"
      },
      {
        "id": "k8-3",
        "term": "Deployment",
        "summary": "Declarative desired state for pods and replicas.",
        "category": "Cloud"
      },
      {
        "id": "k8-4",
        "term": "Service & DNS",
        "summary": "Stable networking for dynamic pods.",
        "category": "Cloud"
      },
      {
        "id": "k8-5",
        "term": "Ingress",
        "summary": "Layer 7 routing from external HTTP/S traffic to services.",
        "category": "Cloud"
      },
      {
        "id": "k8-6",
        "term": "ConfigMaps & Secrets",
        "summary": "Decouple configuration from container images.",
        "category": "Cloud"
      },
      {
        "id": "k8-7",
        "term": "Health Probes",
        "summary": "Liveness, readiness, and startup checks.",
        "category": "Cloud"
      },
      {
        "id": "k8-8",
        "term": "Volumes & StorageClasses",
        "summary": "Durable storage beyond pod lifecycle.",
        "category": "Cloud"
      },
      {
        "id": "k8-9",
        "term": "Helm & packaging",
        "summary": "Package manager for Kubernetes manifests.",
        "category": "Cloud"
      },
      {
        "id": "k8-10",
        "term": "Observability",
        "summary": "Metrics, logs, and events inside Kubernetes.",
        "category": "Cloud"
      }
    ],
    "quiz": [
      {
        "question": "A Kubernetes Pod is:",
        "options": [
          "A VM image",
          "The smallest deployable unit containing one or more containers",
          "A storage bucket",
          "A user account"
        ]
      },
      {
        "question": "Which resource declares desired replicas and image version?",
        "options": [
          "Service",
          "Deployment",
          "ConfigMap",
          "Secret"
        ]
      },
      {
        "question": "Ingress is mainly used for:",
        "options": [
          "Block storage",
          "Layer 7 HTTP routing and TLS termination",
          "Atomic counters",
          "Host kernel patching"
        ]
      },
      {
        "question": "Readiness probes affect:",
        "options": [
          "Image pulls",
          "Whether traffic is sent to the pod",
          "Node boot order",
          "SSH access"
        ]
      },
      {
        "question": "Helm is best described as:",
        "options": [
          "A container runtime",
          "A Kubernetes package manager",
          "A database system",
          "A network plugin"
        ]
      },
      {
        "question": "ConfigMaps are for:",
        "options": [
          "Encrypting backups",
          "Non-sensitive configuration data",
          "User authentication",
          "Hardware drivers"
        ]
      }
    ]
  },
  {
    "id": "database-fundamentals",
    "number": "D1",
    "title": "Database Fundamentals",
    "subtitle": "SQL, NoSQL, data modeling, indexing, and transactions",
    "category": "Storage",
    "level": "Intermediate",
    "icon": "Database",
    "concepts": [
      {
        "id": "db-1",
        "term": "Relational Model",
        "summary": "Tables, rows, columns, keys, and relationships.",
        "category": "Storage"
      },
      {
        "id": "db-2",
        "term": "SQL Essentials",
        "summary": "SELECT, JOIN, WHERE, GROUP BY, transactions.",
        "category": "Storage"
      },
      {
        "id": "db-3",
        "term": "Indexes & Query Plans",
        "summary": "Accelerating reads with sorted structures.",
        "category": "Storage"
      },
      {
        "id": "db-4",
        "term": "ACID",
        "summary": "Atomicity, consistency, isolation, durability.",
        "category": "Storage"
      },
      {
        "id": "db-5",
        "term": "NoSQL",
        "summary": "Document, key-value, column-family, and graph stores.",
        "category": "Storage"
      },
      {
        "id": "db-6",
        "term": "CAP Theorem",
        "summary": "Consistency, availability, partition tolerance: pick two.",
        "category": "Storage"
      },
      {
        "id": "db-7",
        "term": "Data Modeling",
        "summary": "Designing schemas for access patterns.",
        "category": "Storage"
      },
      {
        "id": "db-8",
        "term": "Sharding & Replication",
        "summary": "Horizontal scaling and high availability.",
        "category": "Storage"
      },
      {
        "id": "db-9",
        "term": "Caching Strategies",
        "summary": "Cache-aside, write-through, write-behind, TTL.",
        "category": "Storage"
      },
      {
        "id": "db-10",
        "term": "Change Data Capture",
        "summary": "Streaming data changes from databases.",
        "category": "Storage"
      }
    ],
    "quiz": [
      {
        "question": "A primary key uniquely identifies:",
        "options": [
          "A network port",
          "A row in a table",
          "A server rack",
          "An operating system"
        ]
      },
      {
        "question": "JOIN is used to:",
        "options": [
          "Encrypt data",
          "Combine rows from two tables",
          "Delete records",
          "Compress backups"
        ]
      },
      {
        "question": "ACID guarantees:",
        "options": [
          "Network speed",
          "Transaction reliability",
          "Disk size",
          "CPU scheduling"
        ]
      },
      {
        "question": "CAP theorem says you must trade:",
        "options": [
          "CPU vs memory",
          " Consistency vs availability during partition",
          "Disk vs network",
          "RAM vs storage"
        ]
      },
      {
        "question": "Indexes mainly improve:",
        "options": [
          "Write throughput",
          "Read performance at some write cost",
          "Network latency",
          "Power efficiency"
        ]
      },
      {
        "question": "CDC streams:",
        "options": [
          "CPU metrics",
          "Data changes from databases",
          "Network packets",
          "User passwords"
        ]
      }
    ]
  },
  {
    "id": "cicd-gitops",
    "number": "C9",
    "title": "CI/CD & GitOps",
    "subtitle": "Pipelines, automation, release strategies, and declarative operations",
    "category": "Cloud",
    "level": "Intermediate",
    "icon": "GitBranch",
    "concepts": [
      {
        "id": "cicd-1",
        "term": "Continuous Integration",
        "summary": "Merge often, test automatically.",
        "category": "Cloud"
      },
      {
        "id": "cicd-2",
        "term": "Continuous Delivery/Deployment",
        "summary": "Release-ready code deployed automatically or with one click.",
        "category": "Cloud"
      },
      {
        "id": "cicd-3",
        "term": "Pipeline Stages",
        "summary": "Build, test, scan, package, deploy, verify.",
        "category": "Cloud"
      },
      {
        "id": "cicd-4",
        "term": "Infrastructure as Code",
        "summary": "Declarative infrastructure defined in versioned files.",
        "category": "Cloud"
      },
      {
        "id": "cicd-5",
        "term": "GitOps",
        "summary": "Git is the source of truth for system state.",
        "category": "Cloud"
      },
      {
        "id": "cicd-6",
        "term": "Release Strategies",
        "summary": "Blue/green, canary, rolling, feature flags.",
        "category": "Cloud"
      },
      {
        "id": "cicd-7",
        "term": "Secrets Management in Pipelines",
        "summary": "Short-lived credentials, audit logs, least privilege.",
        "category": "Security"
      },
      {
        "id": "cicd-8",
        "term": "Artifact Management",
        "summary": "Versioned container images, packages, and manifests.",
        "category": "Cloud"
      },
      {
        "id": "cicd-9",
        "term": "Testing Strategies",
        "summary": "Unit, integration, contract, E2E, performance.",
        "category": "Cloud"
      },
      {
        "id": "cicd-10",
        "term": "Observability for Releases",
        "summary": "Metrics, logs, and alerts during and after deploy.",
        "category": "Cloud"
      }
    ],
    "quiz": [
      {
        "question": "Continuous Integration mainly:",
        "options": [
          "Deploys to production directly",
          "Builds and tests code on every commit",
          "Manages databases",
          "Writes documentation"
        ]
      },
      {
        "question": "GitOps treats Git as:",
        "options": [
          "A deployment script runner",
          "The source of truth for desired system state",
          "A password vault",
          "A network monitor"
        ]
      },
      {
        "question": "Blue/green deployment differs from canary because it:",
        "options": [
          "Uses fewer servers",
          "Swaps entire environments instead of shifting traffic gradually",
          "Disables monitoring",
          "Avoids testing"
        ]
      },
      {
        "question": "Infrastructure as Code is valuable because it:",
        "options": [
          "Hides infrastructure cost",
          "Makes infrastructure versioned and reviewable",
          "Removes need for security",
          "Speeds up CPUs"
        ]
      },
      {
        "question": "DORA metrics focus on:",
        "options": [
          "Database size",
          "Delivery performance and reliability",
          "CPU temperature",
          "Cable length"
        ]
      },
      {
        "question": "Artifact scanning in CI/CD mainly catches:",
        "options": [
          "Stylistic issues",
          "Known vulnerabilities",
          "Wi-Fi signal",
          "Printer jams"
        ]
      }
    ]
  },
  {
    "id": "cybersecurity-basics",
    "number": "S3",
    "title": "Cybersecurity Basics",
    "subtitle": "Threats, defenses, identity, encryption, and incident response",
    "category": "Security",
    "level": "Beginner",
    "icon": "Shield",
    "concepts": [
      {
        "id": "cybersecurity-basics-c1",
        "term": "CIA Triad",
        "summary": "Confidentiality, integrity, availability.",
        "category": "Security"
      },
      {
        "id": "cybersecurity-basics-c2",
        "term": "Threats & Attacks",
        "summary": "Malware, phishing, ransomware, social engineering.",
        "category": "Security"
      },
      {
        "id": "cybersecurity-basics-c3",
        "term": "Authentication & Authorization",
        "summary": "Proving identity and enforcing permissions.",
        "category": "Security"
      },
      {
        "id": "cybersecurity-basics-c4",
        "term": "Encryption",
        "summary": "Confidentiality in transit and at rest.",
        "category": "Security"
      },
      {
        "id": "cybersecurity-basics-c5",
        "term": "Zero Trust",
        "summary": "Never trust, always verify.",
        "category": "Security"
      },
      {
        "id": "cybersecurity-basics-c6",
        "term": "Vulnerability Management",
        "summary": "Find, prioritize, and fix weaknesses.",
        "category": "Security"
      },
      {
        "id": "cybersecurity-basics-c7",
        "term": "Network Defenses",
        "summary": "Firewalls, segmentation, IDS/IPS, and proxy.",
        "category": "Security"
      },
      {
        "id": "cybersecurity-basics-c8",
        "term": "Secure Coding",
        "summary": "Writing software that resists exploitation.",
        "category": "Security"
      },
      {
        "id": "cybersecurity-basics-c9",
        "term": "Incident Response",
        "summary": "Detect, contain, eradicate, recover.",
        "category": "Security"
      },
      {
        "id": "cybersecurity-basics-c10",
        "term": "Compliance & Policy",
        "summary": "Standards that enforce baseline security practices.",
        "category": "Security"
      }
    ],
    "quiz": [
      {
        "question": "CIA stands for:",
        "options": [
          "Central Intelligence Agency",
          "Confidentiality, Integrity, Availability",
          "Computer Interface Access",
          "Cloud Integration Architecture"
        ]
      },
      {
        "question": "Phishing is best described as:",
        "options": [
          "Network scanning",
          "Social engineering to steal credentials",
          "SQL optimization",
          "Antivirus software"
        ]
      },
      {
        "question": "MFA improves:",
        "options": [
          "Internet speed",
          "Identity assurance",
          "Disk space",
          "CPU clock"
        ]
      },
      {
        "question": "Zero Trust assumes:",
        "options": [
          "All internal traffic is safe",
          "Every request needs verification regardless of origin",
          "Firewalls are unnecessary",
          "Encryption is optional"
        ]
      },
      {
        "question": "A firewall mainly:",
        "options": [
          "Boosts CPU speed",
          "Filters network traffic by policy",
          "Encrypts disks",
          "Prints documents"
        ]
      },
      {
        "question": "Secure coding primarily prevents:",
        "options": [
          "Hardware failure",
          "Software exploitation via input handling flaws",
          "Network cable issues",
          "Power outages"
        ]
      }
    ]
  },
  {
    "id": "troubleshooting-methodology",
    "number": "T1",
    "title": "Troubleshooting & Root Cause Analysis",
    "subtitle": "Structured problem solving, diagnostics, and reliable fixes",
    "category": "Cloud",
    "level": "Intermediate",
    "icon": "Search",
    "concepts": [
      {
        "id": "tr-1",
        "term": "Troubleshooting Mindset",
        "summary": "Start with facts, not assumptions.",
        "category": "Cloud"
      },
      {
        "id": "tr-2",
        "term": "Layered Diagnostics",
        "summary": "Bottom-up or top-down isolation.",
        "category": "Cloud"
      },
      {
        "id": "tr-3",
        "term": "The 5 Whys",
        "summary": "Ask why repeatedly to find root cause.",
        "category": "Cloud"
      },
      {
        "id": "tr-4",
        "term": "Error Budget & Blameless Culture",
        "summary": "Reliability targets and psychological safety.",
        "category": "Cloud"
      },
      {
        "id": "tr-5",
        "term": "Logs, Metrics, Traces",
        "summary": "Three signals for diagnosis.",
        "category": "Cloud"
      },
      {
        "id": "tr-6",
        "term": "Common Failure Modes",
        "summary": "Resource exhaustion, config errors, dependency failures.",
        "category": "Cloud"
      },
      {
        "id": "tr-7",
        "term": "Rollbacks & Mitigation",
        "summary": "Fast recovery buys time for root cause fixes.",
        "category": "Cloud"
      },
      {
        "id": "tr-8",
        "term": "Runbooks & Playbooks",
        "summary": "Codified response steps for known patterns.",
        "category": "Cloud"
      },
      {
        "id": "tr-9",
        "term": "Reproduction & Isolation",
        "summary": "Create a minimal test case to prove cause.",
        "category": "Cloud"
      },
      {
        "id": "tr-10",
        "term": "Documentation & Knowledge Sharing",
        "summary": "Capture learnings so the team improves.",
        "category": "Cloud"
      }
    ],
    "quiz": [
      {
        "question": "The 5 Whys helps find:",
        "options": [
          "Quick temporary fixes",
          "Root cause of a problem",
          "Faster CPUs",
          "Bigger disks"
        ]
      },
      {
        "question": "A rollback is useful when:",
        "options": [
          "You want to rewrite history",
          "You need fast recovery before root cause analysis",
          "You never plan changes",
          "You avoid backups"
        ]
      },
      {
        "question": "Error budgets express:",
        "options": [
          "Disk space limits",
          "Acceptable unreliability to enable change",
          "Network speed",
          "Power usage"
        ]
      },
      {
        "question": "Blameless postmortems focus on:",
        "options": [
          "Punishing individuals",
          "System and process fixes",
          "Hiding evidence",
          "Avoiding change"
        ]
      },
      {
        "question": "Logs differ from metrics because logs:",
        "options": [
          "Are always numeric",
          "Provide detailed discrete event context",
          "Replace backups",
          "Store passwords"
        ]
      },
      {
        "question": "A minimal reproduction helps by:",
        "options": [
          "Slowing teams down",
          "Isolating the exact trigger for a testable fix",
          "Increasing cost",
          "Disabling monitoring"
        ]
      }
    ]
  },
  {
    "id": "kubernetes-gitops",
    "number": "K2",
    "title": "Kubernetes & GitOps",
    "subtitle": "Declarative control planes, controllers, progressive delivery, and policy",
    "category": "Cloud",
    "level": "Expert",
    "icon": "Container",
    "concepts": [
      {
        "id": "k2-1",
        "term": "Control Plane",
        "summary": "The brain of Kubernetes: API server, scheduler, controllers.",
        "category": "Cloud"
      },
      {
        "id": "k2-2",
        "term": "Custom Resource Definitions",
        "summary": "Extend Kubernetes with your own resource types.",
        "category": "Cloud"
      },
      {
        "id": "k2-3",
        "term": "Operators",
        "summary": "Software that automates complex stateful applications.",
        "category": "Cloud"
      },
      {
        "id": "k2-4",
        "term": "Progressive Delivery",
        "summary": "Reduce blast radius with gradual rollout strategies.",
        "category": "Cloud"
      },
      {
        "id": "k2-5",
        "term": "GitOps Architecture",
        "summary": "Git as the single source of truth for cluster state.",
        "category": "Cloud"
      },
      {
        "id": "k2-6",
        "term": "Policy Enforcement",
        "summary": "Safety guardrails using admission control.",
        "category": "Cloud"
      },
      {
        "id": "k2-7",
        "term": "Multi-Tenancy",
        "summary": "Isolating many teams or workloads on one cluster.",
        "category": "Cloud"
      },
      {
        "id": "k2-8",
        "term": "etcd & Cluster State",
        "summary": "Distributed consistent store for Kubernetes facts.",
        "category": "Cloud"
      },
      {
        "id": "k2-9",
        "term": "Service Meshes",
        "summary": "Transparent networking, security, and observability for services.",
        "category": "Cloud"
      },
      {
        "id": "k2-10",
        "term": "Cluster API",
        "summary": "Declarative management of Kubernetes clusters themselves.",
        "category": "Cloud"
      },
      {
        "id": "kg-8",
        "term": "StatefulSets & Persistent Data",
        "summary": "Managing stateful workloads with stable identity and storage.",
        "category": "Cloud"
      },
      {
        "id": "kg-9",
        "term": "Cluster Federation & Multi-cluster",
        "summary": "Scaling Kubernetes across regions and clouds.",
        "category": "Cloud"
      }
    ],
    "quiz": [
      {
        "question": "The Kubernetes API server is responsible for:",
        "options": [
          "Storing passwords",
          "Validating objects and exposing the API",
          "Running containers",
          "Compiling code"
        ]
      },
      {
        "question": "An Operator mainly:",
        "options": [
          "Compiles Go code",
          "Automates app-specific lifecycle tasks",
          "Replaces etcd",
          "Compresses logs"
        ]
      },
      {
        "question": "In GitOps, the source of truth is:",
        "options": [
          "Live cluster state",
          "Git repository",
          "Docker Hub",
          "Kubeconfig file"
        ]
      },
      {
        "question": "Policy admission control is valuable because it:",
        "options": [
          "Speeds up scheduling",
          "Prevents bad configurations before they are persisted",
          "Deletes old pods",
          "Increases replica count"
        ]
      },
      {
        "question": "etcd stores:",
        "options": [
          "Container images",
          "Cluster state and API objects",
          "Application logs",
          "User passwords only"
        ]
      },
      {
        "question": "A canary rollout is an example of:",
        "options": [
          "Big-bang release",
          "Progressive delivery",
          "Database backup",
          "Image compression"
        ]
      },
      {
        "question": "Soft multi-tenancy typically uses:",
        "options": [
          "Separate physical clusters by default",
          "Namespaces plus quotas and RBAC",
          "Shared root credentials",
          "No network isolation"
        ]
      },
      {
        "question": "A service mesh sidecar mainly:",
        "options": [
          "Replaces the container runtime",
          "Handles cross-cutting networking and observability",
          "Schedules pods",
          "Provisions volumes"
        ]
      },
      {
        "question": "etcd is primarily used to:",
        "options": [
          "Run containers",
          "Store cluster state",
          "Schedule pods",
          "Monitor latency"
        ]
      },
      {
        "question": "A Kubernetes Operator mainly:",
        "options": [
          "Encrypts backups",
          "Automates operational tasks for an application",
          "Replaces DNS",
          "Runs user accounts"
        ]
      },
      {
        "question": "GitOps differs from manual kubectl because it:",
        "options": [
          "Never uses Git",
          "Treats Git as the desired-state source of truth",
          "Requires SSH to every node",
          "Disables RBAC"
        ]
      },
      {
        "question": "A service mesh adds value by:",
        "options": [
          "Replacing the container runtime",
          "Managing service-to-service traffic without app changes",
          "Removing backups",
          "Hardening physical switches"
        ]
      },
      {
        "question": "OPA Gatekeeper is used for:",
        "options": [
          "Packet filtering",
          "Policy enforcement and compliance checks",
          "CPU scheduling",
          "Container image scanning"
        ]
      },
      {
        "question": "CRDs allow you to:",
        "options": [
          "Create custom Kubernetes resource types",
          "Delete nodes",
          "Reset etcd",
          "Disable namespaces"
        ]
      },
      {
        "question": "StatefulSets are best for:",
        "options": [
          "Static HTML sites",
          "Stateful workloads like databases that need stable identity",
          "One-shot cron jobs",
          "Load balancers"
        ]
      },
      {
        "question": "Which component persistently stores Kubernetes cluster state?",
        "options": [
          "Scheduler",
          "API Server",
          "etcd",
          "kubelet"
        ]
      },
      {
        "question": "An Operator primarily helps by:",
        "options": [
          "Hardcoding secrets",
          "Automating application lifecycle and operations",
          "Replacing Docker",
          "Defragmenting disks"
        ]
      },
      {
        "question": "GitOps treats Git as:",
        "options": [
          "Ignored config",
          "The desired-state source of truth",
          "A secrets vault",
          "A network switch"
        ]
      },
      {
        "question": "Progressive delivery reduces risk by:",
        "options": [
          "Changing everything at once",
          "Skipping tests",
          "Gradually shifting traffic while monitoring",
          "Disabling backups"
        ]
      },
      {
        "question": "A cluster mesh or sidecar mainly:",
        "options": [
          "Decreases latency by removing features",
          "Adds networking, security, and observability without app changes",
          "Runs databases",
          "Compresses backups"
        ]
      },
      {
        "question": "Admission control is valuable because it:",
        "options": [
          "Speeds up pods",
          "Blocks invalid or non-compliant objects before they are stored",
          "Defragments volumes",
          "Scales DNS"
        ]
      },
      {
        "question": "Multi-tenancy in Kubernetes typically relies on:",
        "options": [
          "Sharing root credentials",
          "Namespaces, RBAC, quotas, and network policies",
          "Disabling TLS",
          "Hardcoding API URLs"
        ]
      }
    ]
  },
  {
    "id": "advanced-cloud-networking",
    "number": "N5",
    "title": "Advanced Cloud Networking",
    "subtitle": "Service mesh, distributed DNS, transit, peering, and hybrid routing",
    "category": "Networking",
    "level": "Expert",
    "icon": "Network",
    "concepts": [
      {
        "id": "an-1",
        "term": "Transit Gateway & Hub-Spoke",
        "summary": "Centralized routing for many VPCs and on-prem networks.",
        "category": "Networking"
      },
      {
        "id": "an-2",
        "term": "VPC Peering Limitations",
        "summary": "Non-transitive, asymmetric, and potential overlapping CIDR issues.",
        "category": "Networking"
      },
      {
        "id": "an-3",
        "term": "PrivateLink & Endpoint Services",
        "summary": "Private, provider-managed connectivity to services.",
        "category": "Networking"
      },
      {
        "id": "an-4",
        "term": "BGP in the Cloud",
        "summary": "Dynamic routing between networks and on-prem.",
        "category": "Networking"
      },
      {
        "id": "an-5",
        "term": "Egress & NAT Complexities",
        "summary": "Managing outbound traffic at scale.",
        "category": "Networking"
      },
      {
        "id": "an-6",
        "term": "Network Segmentation",
        "summary": "Limiting lateral movement with layers of controls.",
        "category": "Networking"
      },
      {
        "id": "an-7",
        "term": "Hybrid Cloud Routing",
        "summary": "Connecting on-prem datacenters with cloud networks.",
        "category": "Networking"
      },
      {
        "id": "an-8",
        "term": "Observability for Networks",
        "summary": "Flow logs, telemetry, path analysis, and synthetic tests.",
        "category": "Networking"
      },
      {
        "id": "an-9",
        "term": "Load Balancer Modes",
        "summary": "L4 versus L7, proxy versus pass-through, and modern patterns.",
        "category": "Networking"
      },
      {
        "id": "an-10",
        "term": "Advanced DNS Routing",
        "summary": "Geo, latency, weighted, failover, and IP-based routing.",
        "category": "Networking"
      },
      {
        "id": "acn-1",
        "term": "VPC Architecture",
        "summary": "Isolated logical networks within a cloud provider.",
        "category": "Networking"
      },
      {
        "id": "acn-2",
        "term": "Subnet Design and IPAM",
        "summary": "Division of VPC CIDR into usable subnets.",
        "category": "Networking"
      },
      {
        "id": "acn-3",
        "term": "Security Groups and NACLs",
        "summary": "Stateful and stateless traffic filters.",
        "category": "Networking"
      },
      {
        "id": "acn-4",
        "term": "Load Balancing Strategies",
        "summary": "L4 vs L7 load balancing and traffic distribution.",
        "category": "Networking"
      },
      {
        "id": "acn-5",
        "term": "Private Connectivity",
        "summary": "VPN, Direct Connect, ExpressRoute, and Private Link.",
        "category": "Networking"
      },
      {
        "id": "acn-6",
        "term": "Cloud DNS and Traffic Management",
        "summary": "Hosted zones, private resolution, and global routing.",
        "category": "Networking"
      },
      {
        "id": "acn-7",
        "term": "Service Endpoints and PrivateLink",
        "summary": "Expose PaaS and SaaS privately inside your VPC.",
        "category": "Networking"
      },
      {
        "id": "acn-8",
        "term": "Packet Mirroring and Traffic Inspection",
        "summary": "Copying traffic for monitoring and analysis.",
        "category": "Networking"
      }
    ],
    "quiz": [
      {
        "question": "Transit Gateway is best described as:",
        "options": [
          "A single VPC",
          "A central hub connecting many VPCs and VPNs",
          "A router for one subnet",
          "A DNS cache"
        ]
      },
      {
        "question": "VPC peering is:",
        "options": [
          "Always transitive",
          "Non-transitive",
          "A DNS service",
          "A VPN alternative only"
        ]
      },
      {
        "question": "PrivateLink avoids:",
        "options": [
          "Public internet exposure for service traffic",
          "Using TLS",
          "Subnet design",
          "Instance types"
        ]
      },
      {
        "question": "BGP is primarily used for:",
        "options": [
          "Encrypting backups",
          "Dynamic routing between networks",
          "Storing secrets",
          "Formatting disks"
        ]
      },
      {
        "question": "Network segmentation reduces risk by:",
        "options": [
          "Increasing bandwidth",
          "Limiting lateral movement between zones",
          "Removing DNS",
          "Disabling backups"
        ]
      },
      {
        "question": "Flow logs help with:",
        "options": [
          "Writing application code",
          "Understanding who contacted whom and on which ports",
          "Billing only",
          "CPU scheduling"
        ]
      },
      {
        "question": "In hybrid cloud, preferring private links over internet links:",
        "options": [
          "Reduces latency and increases predictability",
          "Disables routing",
          "Removes peering",
          "Disables TLS"
        ]
      },
      {
        "question": "L7 load balancers add:",
        "options": [
          "Lower latency by removing headers",
          "HTTP-aware routing and policy",
          "More packet loss",
          "Smaller MTU"
        ]
      },
      {
        "question": "A VPC primarily provides:",
        "options": [
          "Physical server hosting",
          "Isolated logical cloud networking",
          "Database replication",
          "Disk encryption"
        ]
      },
      {
        "question": "Security Groups differ from NACLs because they are:",
        "options": [
          "Always stateless",
          "Stateful and attached to instances",
          "A routing protocol",
          "A DNS service"
        ]
      },
      {
        "question": "Private connectivity like Direct Connect improves:",
        "options": [
          "Disk speed",
          "Consistent low-latency private network path",
          "CPU power",
          "Font rendering"
        ]
      },
      {
        "question": "Private Link lets you access:",
        "options": [
          "Public internet faster",
          "Provider services via private IP inside your VPC",
          "Physical switches",
          "Hardware keys"
        ]
      },
      {
        "question": "Layer 7 load balancers can:",
        "options": [
          "Route based on hostname, path, and headers",
          "Only switch MAC addresses",
          "Run without TCP",
          "Defragment packets"
        ]
      },
      {
        "question": "IPAM helps avoid:",
        "options": [
          "Password reuse",
          "IP address overlap across VPCs",
          "Bad commit messages",
          "Cache stampedes"
        ]
      },
      {
        "question": "Latency-based DNS routing chooses:",
        "options": [
          "The cheapest region",
          "The region with lowest latency for the client",
          "Random IPs",
          "The oldest server"
        ]
      },
      {
        "question": "A VPC mainly provides:",
        "options": [
          "Physical servers",
          "Isolated logical cloud networking",
          "Encryption keys",
          "Backups"
        ]
      },
      {
        "question": "Which is stateless and operates at the subnet layer?",
        "options": [
          "Security Group",
          "NACL",
          "IAM Policy",
          "Key Vault"
        ]
      },
      {
        "question": "Private Link helps by:",
        "options": [
          "Increasing public exposure",
          "Accessing provider services over private IP",
          "Speeding up disk IO",
          "Compressing backups"
        ]
      },
      {
        "question": "Packet mirroring is primarily used for:",
        "options": [
          "Backup creation",
          "IDS/IPS and traffic analysis",
          "CPU scheduling",
          "Disk defragmentation"
        ]
      },
      {
        "question": "Latency-based DNS routing selects:",
        "options": [
          "Random IP",
          "The fastest region for the client",
          "The oldest server",
          "Cheapest instance type"
        ]
      }
    ]
  },
  {
    "id": "monitoring-observability-advanced",
    "number": "C10",
    "title": "Monitoring & Observability Advanced",
    "subtitle": "OpenTelemetry, SLI engineering, incident response, and production debugging",
    "category": "Cloud",
    "level": "Expert",
    "icon": "Activity",
    "concepts": [
      {
        "id": "moa-1",
        "term": "OpenTelemetry",
        "summary": "Vendor-neutral telemetry collection standard.",
        "category": "Cloud"
      },
      {
        "id": "moa-2",
        "term": "Service Maps & Topology",
        "summary": "Visualize dependency graphs from telemetry.",
        "category": "Cloud"
      },
      {
        "id": "moa-3",
        "term": "Golden Signals",
        "summary": "Latency, traffic, errors, saturation.",
        "category": "Cloud"
      },
      {
        "id": "moa-4",
        "term": "APM & Profiling",
        "summary": "Application performance management and continuous profiling.",
        "category": "Cloud"
      },
      {
        "id": "moa-5",
        "term": "Log Aggregation & Analysis",
        "summary": "Centralized structured logs with fast search.",
        "category": "Cloud"
      },
      {
        "id": "moa-6",
        "term": "SLO Burn Rate Alerting",
        "summary": "Alerts based on error budget consumption speed.",
        "category": "Cloud"
      },
      {
        "id": "moa-7",
        "term": "Runbook Automation",
        "summary": "Automate incident response steps where safe.",
        "category": "Cloud"
      },
      {
        "id": "moa-8",
        "term": "Chaos & Fault Injection",
        "summary": "Test observability and recovery by breaking things.",
        "category": "Cloud"
      },
      {
        "id": "moa-9",
        "term": "Cost-Aware Observability",
        "summary": "Balance telemetry value against ingest and storage cost.",
        "category": "Cloud"
      },
      {
        "id": "moa-10",
        "term": "Correlation & Root Cause Analysis",
        "summary": "Connect signals across logs, metrics, and traces during incidents.",
        "category": "Cloud"
      },
      {
        "id": "mo-1",
        "term": "Metrics & Prometheus",
        "summary": "Time-series numeric signals for systems.",
        "category": "Cloud"
      },
      {
        "id": "mo-2",
        "term": "Logs & Structured Logging",
        "summary": "Timestamped event records with machine-parseable fields.",
        "category": "Cloud"
      },
      {
        "id": "mo-3",
        "term": "Distributed Tracing",
        "summary": "Request paths across microservices.",
        "category": "Cloud"
      },
      {
        "id": "mo-5",
        "term": "Alerting & SLOs",
        "summary": "Signal reliability through targets and thresholds.",
        "category": "Cloud"
      },
      {
        "id": "mo-6",
        "term": "Dashboards & Visualization",
        "summary": "Contextual views for humans and systems.",
        "category": "Cloud"
      },
      {
        "id": "mo-8",
        "term": "Synthetic Monitoring",
        "summary": "Active probing of endpoints and workflows.",
        "category": "Cloud"
      },
      {
        "id": "mo-9",
        "term": "On-call & Incident Response",
        "summary": "Reliable human response to alerts.",
        "category": "Cloud"
      },
      {
        "id": "monitoring-observability-advanced-c22",
        "term": "Alerting Quality",
        "summary": "Low-noise, actionable alerts with runbooks.",
        "category": "Cloud"
      }
    ],
    "quiz": [
      {
        "question": "Golden signals include:",
        "options": [
          "CPU, RAM, disk, network",
          "Latency, traffic, errors, saturation",
          "Builds, commits, branches, tags",
          "HTTP, TCP, UDP, ICMP"
        ]
      },
      {
        "question": "OpenTelemetry is valuable because it is:",
        "options": [
          "Tied to one vendor forever",
          "Vendor-neutral instrumentation for logs, metrics, traces",
          "A replacement for Kubernetes",
          "A DNS standard"
        ]
      },
      {
        "question": "Burn rate alerting measures:",
        "options": [
          "Disk consumption",
          "Speed of SLO budget consumption",
          "CPU temperature",
          "Memory fragmentation"
        ]
      },
      {
        "question": "Continuous profiling helps find:",
        "options": [
          "Typo errors",
          "CPU and memory hotspots in production",
          "Missing CSS",
          "DNS misconfigurations"
        ]
      },
      {
        "question": "A good log record includes:",
        "options": [
          "Only the error message",
          "Timestamp, severity, service, traceId",
          "The entire memory dump",
          "Passwords for debugging"
        ]
      },
      {
        "question": "Fault injection during game days tests:",
        "options": [
          "Backup speed",
          "Whether observability and runbooks catch failures",
          "CPU benchmark scores",
          "Network cable quality"
        ]
      },
      {
        "question": "Cost-aware observability focuses on:",
        "options": [
          "Ignoring logs to save money",
          "Balancing telemetry value against storage/ingest cost",
          "Using only one metric",
          "Removing alerts"
        ]
      },
      {
        "question": "Correlation during incident response uses:",
        "options": [
          "Random guessing",
          "Trace IDs, deployment markers, timestamps",
          "Only screenshots",
          "Phone calls only"
        ]
      },
      {
        "question": "Prometheus collects metrics using a:",
        "options": [
          "Push model only",
          "Pull model by scraping endpoints",
          "Random sampling",
          "Log-only pipeline"
        ]
      },
      {
        "question": "Structured logging mainly improves:",
        "options": [
          "Disk speed",
          "Machine-readable filtering and correlation",
          "Video rendering",
          "Password storage"
        ]
      },
      {
        "question": "A distributed trace helps answer:",
        "options": [
          "Total CPU used",
          "Where latency or errors occur across services",
          "File permissions",
          "Disk fragmentation"
        ]
      },
      {
        "question": "OpenTelemetry mainly provides:",
        "options": [
          "A ransomware tool",
          "Vendor-neutral observability standards",
          "Encrypted hard drives",
          "A web server"
        ]
      },
      {
        "question": "Error budgets help teams:",
        "options": [
          "Ignore all incidents",
          "Balance reliability work with feature velocity",
          "Disable backups",
          "Reduce network speed"
        ]
      },
      {
        "question": "Synthetic monitors are best for:",
        "options": [
          "Compressing backups",
          "Proactively testing endpoints before users do",
          "Encrypting databases",
          "Replacing logs"
        ]
      },
      {
        "question": "The RED method stands for:",
        "options": [
          "Rate, Errors, Duration",
          "Redis, Elastic, Docker",
          "Random, Exact, Duplicate",
          "Read, Edit, Delete"
        ]
      },
      {
        "question": "Prometheus is best described as:",
        "options": [
          "A secrets vault",
          "A pull-model time-series metrics system",
          "A DNS service",
          "A queue broker"
        ]
      },
      {
        "question": "Distributed traces correlate spans by:",
        "options": [
          "Random UUIDs",
          "Trace IDs shared across services",
          "MAC addresses",
          "Hostname"
        ]
      },
      {
        "question": "OpenTelemetry mainly helps because it is:",
        "options": [
          "Vendor-locked",
          "Vendor-neutral instrumentation",
          "A container runtime",
          "A network driver"
        ]
      },
      {
        "question": "Burn-rate alerting focuses on:",
        "options": [
          "CPU power limits",
          "Speed of error budget consumption",
          "Password rotation",
          "Disk fragmentation"
        ]
      },
      {
        "question": "A good dashboard focuses on:",
        "options": [
          "Raw tables",
          "Service health, SLOs, and dependency latency",
          "Commit history only",
          "CPU color charts"
        ]
      },
      {
        "question": "Synthetic monitoring is best for:",
        "options": [
          "Backing up databases",
          "Proactively testing endpoints before users do",
          "Encrypting backups",
          "Compressing logs"
        ]
      }
    ]
  },
  {
    "id": "site-reliability-engineering",
    "number": "E1",
    "title": "Site Reliability Engineering",
    "subtitle": "SRE culture, error budgets, incident management, and toil reduction",
    "category": "Cloud",
    "level": "Expert",
    "icon": "Workflow",
    "concepts": [
      {
        "id": "sre-1",
        "term": "SRE Principles",
        "summary": "Google-inspired approach to reliability as software.",
        "category": "Cloud"
      },
      {
        "id": "sre-2",
        "term": "Error Budgets",
        "summary": "Acceptable unreliability budget from SLOs.",
        "category": "Cloud"
      },
      {
        "id": "sre-3",
        "term": "Toil Reduction",
        "summary": "Eliminate repetitive manual work through automation.",
        "category": "Cloud"
      },
      {
        "id": "sre-4",
        "term": "Incident Management",
        "summary": "Detect, respond, resolve, learn.",
        "category": "Cloud"
      },
      {
        "id": "sre-5",
        "term": "Blameless Postmortems",
        "summary": "Learning-focused reviews after incidents.",
        "category": "Cloud"
      },
      {
        "id": "sre-6",
        "term": "Capacity Planning",
        "summary": "Predicting traffic and resource needs ahead of time.",
        "category": "Cloud"
      },
      {
        "id": "sre-7",
        "term": "Change Management",
        "summary": "Reduce risk from deployments and config pushes.",
        "category": "Cloud"
      },
      {
        "id": "sre-8",
        "term": "Alerting Hygiene",
        "summary": "Actionable alerts, clear severity, and healthy on-call.",
        "category": "Cloud"
      },
      {
        "id": "sre-9",
        "term": "User-Facing Reliability",
        "summary": "Design systems around real user experience.",
        "category": "Cloud"
      },
      {
        "id": "sre-10",
        "term": "SRE Culture & Career",
        "summary": "Collaboration between dev and ops with shared incentives.",
        "category": "Cloud"
      },
      {
        "id": "site-reliability-engineering-c11",
        "term": "SLI, SLO, SLA",
        "summary": "Measuring and promising reliability.",
        "category": "Cloud"
      },
      {
        "id": "site-reliability-engineering-c14",
        "term": "Reliability Testing",
        "summary": "Chaos engineering, load testing, and game days.",
        "category": "Cloud"
      }
    ],
    "quiz": [
      {
        "question": "An error budget comes from:",
        "options": [
          "The finance team",
          "SLO target subtracted from 100%",
          "The backlog",
          "Disk quotas"
        ]
      },
      {
        "question": "Toil is best described as:",
        "options": [
          "Strategic planning work",
          "Repetitive manual work that does not scale",
          "Automation coding",
          "Architecture diagrams"
        ]
      },
      {
        "question": "A blameless postmortem focuses on:",
        "options": [
          "Punishing the human operator",
          "System design that allowed the failure",
          "Ignoring root cause",
          "Hiding evidence"
        ]
      },
      {
        "question": "The incident commander role exists to:",
        "options": [
          "Write all the code",
          "Coordinate response and keep decisions fast",
          "Only speak to the media",
          "Approve purchases"
        ]
      },
      {
        "question": "Good SRE alerting:",
        "options": [
          "Alerts on every metric to be safe",
          "Pages only when the on-call must act now",
          "Never uses severity levels",
          "Ignores runbooks"
        ]
      },
      {
        "question": "Change management is important because:",
        "options": [
          "Changes never break anything",
          "Changes are the leading cause of incidents",
          "Automation removes all risk",
          "Backups replace rollbacks"
        ]
      },
      {
        "question": "User-facing reliability differs from backend health because it:",
        "options": [
          "Ignores frontend errors",
          "Measures real user outcomes including client-side failures",
          "Only checks CPU",
          "Measures commit frequency"
        ]
      },
      {
        "question": "SRE culture values:",
        "options": [
          "Heroic all-nighters after outages",
          "Shared incentives and automation over heroics",
          "Siloed ops teams",
          "Avoiding production entirely"
        ]
      },
      {
        "question": "An SLA is:",
        "options": [
          "An internal reliability target",
          "A customer-facing promise with consequences",
          "A log format",
          "A disk partition scheme"
        ]
      },
      {
        "question": "Error budgets are useful because they:",
        "options": [
          "Guarantee zero incidents",
          "Quantify acceptable unreliability to control change risk",
          "Erase logs",
          "Increase latency"
        ]
      },
      {
        "question": "Primary incident response priority is:",
        "options": [
          "Root cause analysis",
          "Restore service quickly",
          "Refactor code",
          "Upgrade DNS"
        ]
      },
      {
        "question": "Toil is best defined as:",
        "options": [
          "Strategic architecture work",
          "Repetitive manual work without lasting value",
          "Automated tests",
          "Database backups"
        ]
      },
      {
        "question": "A postmortem action item should be:",
        "options": [
          "Vague and optional",
          "Specific, assigned, and tracked",
          "Deleted when the team is busy",
          "Sent only to legal"
        ]
      },
      {
        "question": "Change freeze is often used to:",
        "options": [
          "Improve security automatically",
          "Reduce perceived risk but can cause other risks",
          "Increase deployment frequency",
          "Fix all bugs"
        ]
      },
      {
        "question": "Chaos engineering helps by:",
        "options": [
          "Making teams faster at reading",
          "Revealing hidden failure modes before outages",
          "Reducing disk usage",
          "Hardening passwords"
        ]
      },
      {
        "question": "An SLA is defined as:",
        "options": [
          "An internal target",
          "A customer-facing commitment with consequences",
          "A log schema",
          "A routing protocol"
        ]
      },
      {
        "question": "Error budgets help by:",
        "options": [
          "Guaranteeing zero failures",
          "Quantifying acceptable unreliability to control change risk",
          "Erasing historical logs",
          "Increasing latency"
        ]
      },
      {
        "question": "The first incident response priority is:",
        "options": [
          "Root cause analysis",
          "Restore service quickly",
          "Write documentation",
          "Replace hardware"
        ]
      },
      {
        "question": "Blameless postmortems focus on:",
        "options": [
          "Punishing people",
          "System changes that allow prevention",
          "Hiding issues",
          "Avoiding documentation"
        ]
      },
      {
        "question": "Change management matters because:",
        "options": [
          "Changes never cause incidents",
          "Changes are the leading source of incidents",
          "Automation removes all risk",
          "Rollbacks are unnecessary"
        ]
      },
      {
        "question": "Reliability testing helps by:",
        "options": [
          "Increasing backlog",
          "Exposing failure modes proactively",
          "Removing backups",
          "Reducing alert noise"
        ]
      }
    ]
  },
  {
    "id": "infrastructure-as-code-deep-dive",
    "number": "F3",
    "title": "Infrastructure as Code Deep Dive",
    "subtitle": "Terraform, drift detection, state management, environments, and testing",
    "category": "Cloud",
    "level": "Advanced",
    "icon": "Boxes",
    "concepts": [
      {
        "id": "iac-1",
        "term": "Declarative Desired State",
        "summary": "Declare what should exist, not how to create it.",
        "category": "Cloud"
      },
      {
        "id": "iac-2",
        "term": "Terraform Plan & Apply",
        "summary": "Preview changes before mutating infrastructure.",
        "category": "Cloud"
      },
      {
        "id": "iac-3",
        "term": "State Management",
        "summary": "Terraform state as the source of truth for real resources.",
        "category": "Cloud"
      },
      {
        "id": "iac-4",
        "term": "Drift Detection",
        "summary": "Finding configuration drift between IaC and real world.",
        "category": "Cloud"
      },
      {
        "id": "iac-5",
        "term": "Modules & Composition",
        "summary": "Reusable packaged configurations.",
        "category": "Cloud"
      },
      {
        "id": "iac-6",
        "term": "Environments",
        "summary": "Separate but reproducible environments for every stage.",
        "category": "Cloud"
      },
      {
        "id": "iac-7",
        "term": "Testing IaC",
        "summary": "Validate, plan, and behavior-test infrastructure code.",
        "category": "Cloud"
      },
      {
        "id": "iac-8",
        "term": "Secrets in IaC",
        "summary": "Avoid baking secrets into templates or state.",
        "category": "Cloud"
      },
      {
        "id": "iac-9",
        "term": "CloudFormation vs Terraform",
        "summary": "Native provider templates versus multi-cloud declarative tooling.",
        "category": "Cloud"
      },
      {
        "id": "iac-10",
        "term": "Policy & Governance",
        "summary": "Enforce standards across IaC workflows.",
        "category": "Cloud"
      },
      {
        "id": "infrastructure-as-code-deep-dive-c15",
        "term": "Immutable Infrastructure",
        "summary": "Replace, never patch in place.",
        "category": "Cloud"
      }
    ],
    "quiz": [
      {
        "question": "A Terraform plan is useful because it:",
        "options": [
          "Deletes all resources",
          "Shows what will change before apply",
          "Encrypts secrets automatically",
          "Scales compute nodes"
        ]
      },
      {
        "question": "Terraform state should be:",
        "options": [
          "Committed in plaintext to public repos",
          "Remote, shared, and locked across runs",
          "Stored only on laptops",
          "Never backed up"
        ]
      },
      {
        "question": "Infrastructure drift is:",
        "options": [
          "Moving a server physically",
          "Real resources differing from IaC-declared state",
          "A Terraform plan error",
          "A type of backup"
        ]
      },
      {
        "question": "Environment promotion is best done by promoting:",
        "options": [
          "State files directly from dev to prod",
          "Code through shared IaC with isolated state",
          "Manual console changes",
          "VM images only"
        ]
      },
      {
        "question": "Module versioning helps because it:",
        "options": [
          "Speeds up CPU usage",
          "Locks exact behavior for production environments",
          "Deletes old tests",
          "Replaces Terraform entirely"
        ]
      },
      {
        "question": "Policy-as-code for IaC is valuable because it:",
        "options": [
          "Removes review entirely",
          "Blocks non-compliant plans before apply",
          "Disables logging",
          "Increases drift"
        ]
      },
      {
        "question": "git revert is safer than git reset on shared branches because it:",
        "options": [
          "Runs faster",
          "Adds a new inverse commit instead of rewriting history",
          "Deletes commits",
          "Updates licenses"
        ]
      },
      {
        "question": "Tags are typically used for:",
        "options": [
          "Daily small changes",
          "Named version snapshots",
          "Deleting commits",
          "Changing passwords"
        ]
      },
      {
        "question": "Terraform state is used to:",
        "options": [
          "Encrypt disks",
          "Track real resources versus declared configuration",
          "Route DNS",
          "Manage secrets"
        ]
      },
      {
        "question": "Drift detection finds:",
        "options": [
          "Network cable faults",
          "Manual changes outside IaC that differ from declared state",
          "Encrypted backups",
          "Cache issues"
        ]
      },
      {
        "question": "Policy as code mainly helps to:",
        "options": [
          "Speed up network cables",
          "Enforce governance and compliance automatically",
          "Rotate CPU fans",
          "Defragment disks"
        ]
      },
      {
        "question": "Immutable infrastructure means:",
        "options": [
          "Patching servers in place",
          "Replacing instances instead of modifying them",
          "Using WORM disks",
          "Disabling backups"
        ]
      },
      {
        "question": "Remote backends with locking help to:",
        "options": [
          "Avoid concurrent apply conflicts",
          "Increase CPU clock speed",
          "Replace DNS",
          "Defragment backups"
        ]
      },
      {
        "question": "Modules in Terraform are mainly for:",
        "options": [
          "Hardcoded values",
          "Reusable packaged infrastructure patterns",
          "Password storage",
          "Encrypting disks"
        ]
      },
      {
        "question": "Sentinel or OPA is used with IaC to:",
        "options": [
          "Defragment disks",
          "Block non-compliant infrastructure before provisioning",
          "Speed up network cables",
          "Disable DNS"
        ]
      },
      {
        "question": "In declarative IaC, you:",
        "options": [
          "Write exact create/update/delete steps",
          "Declare desired state and the engine reconciles",
          "Automate emails",
          "Defragment disks"
        ]
      },
      {
        "question": "Drift is:",
        "options": [
          "Moving hardware racks",
          "Real infrastructure differing from declared state",
          "A Git branch",
          "A backup type"
        ]
      },
      {
        "question": "Modules primarily provide:",
        "options": [
          "Hardcoded strings",
          "Reusable tested infrastructure patterns",
          "Email alerts",
          "FS encryption"
        ]
      },
      {
        "question": "Environment promotion should prioritize:",
        "options": [
          "Promoting raw state files",
          "Promoting reviewed code with isolated state",
          "Manual console changes",
          "Image formats"
        ]
      },
      {
        "question": "Policy as code helps by:",
        "options": [
          "Removing reviews",
          "Blocking non-compliant infrastructure before apply",
          "Speeding up cables",
          "Disabling backups"
        ]
      }
    ]
  }
];

// Old ids of modules merged into one; keeps existing links and bookmarks working.
export const MODULE_ALIASES = {"k8s-gitops-advanced":"kubernetes-gitops","k8s-gitops-expert":"kubernetes-gitops","adv-cloud-networking":"advanced-cloud-networking","monitoring-observability":"monitoring-observability-advanced","sre-advanced":"site-reliability-engineering","iac-deep-dive":"infrastructure-as-code-deep-dive"};

export const resolveModuleId = (id) => MODULE_ALIASES[id] || id;
