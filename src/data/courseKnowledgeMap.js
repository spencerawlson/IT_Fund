import { COURSE_KNOWLEDGE_INDEX } from './courseKnowledgeIndex';

// Source attribution for legacy-library modules (ModuleSources).
//
// This used to import courseKnowledge.js — 234KB of extracted PDF fullText
// bundled into the public JS — and keyword-match each module against the
// full text at runtime. The attribution below was precomputed from that
// exact matching (same keywords, same documents) before the fullText was
// removed, so ModuleSources renders identically with no document bodies
// in the bundle. courseKnowledge.js is deleted; only the index
// (slug/source/pages/outline) remains bundled.
const SOURCES_FOR_MODULE = {
  "module-2": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "module-3": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "module-6": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "module-31": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "cloud-foundations": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "virtualization": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "cloud-networking": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "cloud-storage": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "cloud-security": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "cloud-architecture": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "it-fundamentals-internals": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "osi-protocols": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "network-devices-tools": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "windows-active-directory": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "linux-administration": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "cybersecurity-fundamentals": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "cryptography-essentials": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "devops-automation": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "advanced-cybersecurity-soc": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "system-design-reliability": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "cloud-data-analytics": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "cloud-monitoring-observability": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "cloud-governance-compliance": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "cloud-dns-cdn": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "edge-networking-wan": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "it-project-data-analytics": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "linux-unix-fundamentals": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "python-automation-programming": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "kubernetes-container-orchestration": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "database-fundamentals": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "cicd-gitops": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "cybersecurity-basics": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "troubleshooting-methodology": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "kubernetes-gitops": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "advanced-cloud-networking": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "monitoring-observability-advanced": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "site-reliability-engineering": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ],
  "infrastructure-as-code-deep-dive": [
    {
      "source": "Module1.pdf",
      "slug": "module1",
      "pages": 38
    },
    {
      "source": "Module2.pdf",
      "slug": "module2",
      "pages": 24
    },
    {
      "source": "Module3 1.pdf",
      "slug": "module3-1",
      "pages": 27
    },
    {
      "source": "Module3.pdf",
      "slug": "module3",
      "pages": 20
    },
    {
      "source": "Module5 (1).pdf",
      "slug": "module5-1",
      "pages": 24
    },
    {
      "source": "Module5.pdf",
      "slug": "module5",
      "pages": 24
    },
    {
      "source": "Module6.pdf",
      "slug": "module6",
      "pages": 21
    },
    {
      "source": "Module7.pdf",
      "slug": "module7",
      "pages": 19
    },
    {
      "source": "Module9.pdf",
      "slug": "module9",
      "pages": 19
    }
  ]
};

export function getSourcesForModule(moduleId) {
  return SOURCES_FOR_MODULE[moduleId] || [];
}

export function getSourcesForKeyword(keyword) {
  const q = keyword.toLowerCase();
  return COURSE_KNOWLEDGE_INDEX
    .filter((doc) => doc.source.toLowerCase().includes(q)
      || doc.slug.toLowerCase().includes(q)
      || (doc.outline || []).some((line) => line.toLowerCase().includes(q)))
    .map((doc) => ({ source: doc.source, slug: doc.slug, pages: doc.pages }));
}
