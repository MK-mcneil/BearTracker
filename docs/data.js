window.TRACKER_DATA = {
 "tactics": [
  {
   "id": "TA0043",
   "short": "reconnaissance",
   "name": "Reconnaissance"
  },
  {
   "id": "TA0042",
   "short": "resource-development",
   "name": "Resource Development"
  },
  {
   "id": "TA0001",
   "short": "initial-access",
   "name": "Initial Access"
  },
  {
   "id": "TA0002",
   "short": "execution",
   "name": "Execution"
  },
  {
   "id": "TA0003",
   "short": "persistence",
   "name": "Persistence"
  },
  {
   "id": "TA0004",
   "short": "privilege-escalation",
   "name": "Privilege Escalation"
  },
  {
   "id": "TA0005",
   "short": "stealth",
   "name": "Stealth"
  },
  {
   "id": "TA0112",
   "short": "defense-impairment",
   "name": "Defense Impairment"
  },
  {
   "id": "TA0006",
   "short": "credential-access",
   "name": "Credential Access"
  },
  {
   "id": "TA0007",
   "short": "discovery",
   "name": "Discovery"
  },
  {
   "id": "TA0008",
   "short": "lateral-movement",
   "name": "Lateral Movement"
  },
  {
   "id": "TA0009",
   "short": "collection",
   "name": "Collection"
  },
  {
   "id": "TA0011",
   "short": "command-and-control",
   "name": "Command and Control"
  },
  {
   "id": "TA0010",
   "short": "exfiltration",
   "name": "Exfiltration"
  },
  {
   "id": "TA0040",
   "short": "impact",
   "name": "Impact"
  }
 ],
 "techniques": {
  "T1001": {
   "name": "Data Obfuscation",
   "tactics": [
    "command-and-control"
   ]
  },
  "T1001.001": {
   "name": "Junk Data",
   "tactics": [
    "command-and-control"
   ]
  },
  "T1003": {
   "name": "OS Credential Dumping",
   "tactics": [
    "credential-access"
   ]
  },
  "T1003.001": {
   "name": "LSASS Memory",
   "tactics": [
    "credential-access"
   ]
  },
  "T1003.002": {
   "name": "Security Account Manager",
   "tactics": [
    "credential-access"
   ]
  },
  "T1003.003": {
   "name": "NTDS",
   "tactics": [
    "credential-access"
   ]
  },
  "T1003.004": {
   "name": "LSA Secrets",
   "tactics": [
    "credential-access"
   ]
  },
  "T1005": {
   "name": "Data from Local System",
   "tactics": [
    "collection"
   ]
  },
  "T1007": {
   "name": "System Service Discovery",
   "tactics": [
    "discovery"
   ]
  },
  "T1012": {
   "name": "Query Registry",
   "tactics": [
    "discovery"
   ]
  },
  "T1014": {
   "name": "Rootkit",
   "tactics": [
    "stealth"
   ]
  },
  "T1016": {
   "name": "System Network Configuration Discovery",
   "tactics": [
    "discovery"
   ]
  },
  "T1016.001": {
   "name": "Internet Connection Discovery",
   "tactics": [
    "discovery"
   ]
  },
  "T1018": {
   "name": "Remote System Discovery",
   "tactics": [
    "discovery"
   ]
  },
  "T1020": {
   "name": "Automated Exfiltration",
   "tactics": [
    "exfiltration"
   ]
  },
  "T1021": {
   "name": "Remote Services",
   "tactics": [
    "lateral-movement"
   ]
  },
  "T1021.002": {
   "name": "SMB/Windows Admin Shares",
   "tactics": [
    "lateral-movement"
   ]
  },
  "T1021.005": {
   "name": "VNC",
   "tactics": [
    "lateral-movement"
   ]
  },
  "T1021.007": {
   "name": "Cloud Services",
   "tactics": [
    "lateral-movement"
   ]
  },
  "T1025": {
   "name": "Data from Removable Media",
   "tactics": [
    "collection"
   ]
  },
  "T1027": {
   "name": "Obfuscated Files or Information",
   "tactics": [
    "stealth"
   ]
  },
  "T1027.001": {
   "name": "Binary Padding",
   "tactics": [
    "stealth"
   ]
  },
  "T1027.002": {
   "name": "Software Packing",
   "tactics": [
    "stealth"
   ]
  },
  "T1027.004": {
   "name": "Compile After Delivery",
   "tactics": [
    "stealth"
   ]
  },
  "T1027.005": {
   "name": "Indicator Removal from Tools",
   "tactics": [
    "stealth"
   ]
  },
  "T1027.006": {
   "name": "HTML Smuggling",
   "tactics": [
    "stealth"
   ]
  },
  "T1027.009": {
   "name": "Embedded Payloads",
   "tactics": [
    "stealth"
   ]
  },
  "T1027.010": {
   "name": "Command Obfuscation",
   "tactics": [
    "stealth"
   ]
  },
  "T1027.011": {
   "name": "Fileless Storage",
   "tactics": [
    "stealth"
   ]
  },
  "T1027.012": {
   "name": "LNK Icon Smuggling",
   "tactics": [
    "stealth"
   ]
  },
  "T1027.013": {
   "name": "Encrypted/Encoded File",
   "tactics": [
    "stealth"
   ]
  },
  "T1027.015": {
   "name": "Compression",
   "tactics": [
    "stealth"
   ]
  },
  "T1027.016": {
   "name": "Junk Code Insertion",
   "tactics": [
    "stealth"
   ]
  },
  "T1030": {
   "name": "Data Transfer Size Limits",
   "tactics": [
    "exfiltration"
   ]
  },
  "T1033": {
   "name": "System Owner/User Discovery",
   "tactics": [
    "discovery"
   ]
  },
  "T1036": {
   "name": "Masquerading",
   "tactics": [
    "stealth"
   ]
  },
  "T1036.005": {
   "name": "Match Legitimate Resource Name or Location",
   "tactics": [
    "stealth"
   ]
  },
  "T1037": {
   "name": "Boot or Logon Initialization Scripts",
   "tactics": [
    "persistence",
    "privilege-escalation"
   ]
  },
  "T1037.001": {
   "name": "Logon Script (Windows)",
   "tactics": [
    "persistence",
    "privilege-escalation"
   ]
  },
  "T1037.004": {
   "name": "RC Scripts",
   "tactics": [
    "persistence",
    "privilege-escalation"
   ]
  },
  "T1039": {
   "name": "Data from Network Shared Drive",
   "tactics": [
    "collection"
   ]
  },
  "T1040": {
   "name": "Network Sniffing",
   "tactics": [
    "credential-access",
    "discovery"
   ]
  },
  "T1041": {
   "name": "Exfiltration Over C2 Channel",
   "tactics": [
    "exfiltration"
   ]
  },
  "T1046": {
   "name": "Network Service Discovery",
   "tactics": [
    "discovery"
   ]
  },
  "T1047": {
   "name": "Windows Management Instrumentation",
   "tactics": [
    "execution"
   ]
  },
  "T1048.002": {
   "name": "Exfiltration Over Asymmetric Encrypted Non-C2 Protocol",
   "tactics": [
    "exfiltration"
   ]
  },
  "T1049": {
   "name": "System Network Connections Discovery",
   "tactics": [
    "discovery"
   ]
  },
  "T1053.005": {
   "name": "Scheduled Task",
   "tactics": [
    "execution",
    "persistence",
    "privilege-escalation"
   ]
  },
  "T1055": {
   "name": "Process Injection",
   "tactics": [
    "stealth",
    "privilege-escalation"
   ]
  },
  "T1055.001": {
   "name": "Dynamic-link Library Injection",
   "tactics": [
    "stealth",
    "privilege-escalation"
   ]
  },
  "T1056.001": {
   "name": "Keylogging",
   "tactics": [
    "collection",
    "credential-access"
   ]
  },
  "T1057": {
   "name": "Process Discovery",
   "tactics": [
    "discovery"
   ]
  },
  "T1059": {
   "name": "Command and Scripting Interpreter",
   "tactics": [
    "execution"
   ]
  },
  "T1059.001": {
   "name": "PowerShell",
   "tactics": [
    "execution"
   ]
  },
  "T1059.003": {
   "name": "Windows Command Shell",
   "tactics": [
    "execution"
   ]
  },
  "T1059.005": {
   "name": "Visual Basic",
   "tactics": [
    "execution"
   ]
  },
  "T1059.006": {
   "name": "Python",
   "tactics": [
    "execution"
   ]
  },
  "T1059.007": {
   "name": "JavaScript",
   "tactics": [
    "execution"
   ]
  },
  "T1059.009": {
   "name": "Cloud API",
   "tactics": [
    "execution"
   ]
  },
  "T1068": {
   "name": "Exploitation for Privilege Escalation",
   "tactics": [
    "privilege-escalation"
   ]
  },
  "T1069.001": {
   "name": "Local Groups",
   "tactics": [
    "discovery"
   ]
  },
  "T1069.002": {
   "name": "Domain Groups",
   "tactics": [
    "discovery"
   ]
  },
  "T1070.004": {
   "name": "File Deletion",
   "tactics": [
    "stealth"
   ]
  },
  "T1070.006": {
   "name": "Timestomp",
   "tactics": [
    "stealth"
   ]
  },
  "T1071.001": {
   "name": "Web Protocols",
   "tactics": [
    "command-and-control"
   ]
  },
  "T1071.003": {
   "name": "Mail Protocols",
   "tactics": [
    "command-and-control"
   ]
  },
  "T1071.004": {
   "name": "DNS",
   "tactics": [
    "command-and-control"
   ]
  },
  "T1072": {
   "name": "Software Deployment Tools",
   "tactics": [
    "execution",
    "lateral-movement"
   ]
  },
  "T1074.001": {
   "name": "Local Data Staging",
   "tactics": [
    "collection"
   ]
  },
  "T1074.002": {
   "name": "Remote Data Staging",
   "tactics": [
    "collection"
   ]
  },
  "T1078": {
   "name": "Valid Accounts",
   "tactics": [
    "stealth",
    "persistence",
    "privilege-escalation",
    "initial-access"
   ]
  },
  "T1078.001": {
   "name": "Default Accounts",
   "tactics": [
    "stealth",
    "persistence",
    "privilege-escalation",
    "initial-access"
   ]
  },
  "T1078.002": {
   "name": "Domain Accounts",
   "tactics": [
    "stealth",
    "persistence",
    "privilege-escalation",
    "initial-access"
   ]
  },
  "T1078.003": {
   "name": "Local Accounts",
   "tactics": [
    "stealth",
    "persistence",
    "privilege-escalation",
    "initial-access"
   ]
  },
  "T1078.004": {
   "name": "Cloud Accounts",
   "tactics": [
    "stealth",
    "persistence",
    "privilege-escalation",
    "initial-access"
   ]
  },
  "T1080": {
   "name": "Taint Shared Content",
   "tactics": [
    "lateral-movement"
   ]
  },
  "T1082": {
   "name": "System Information Discovery",
   "tactics": [
    "discovery"
   ]
  },
  "T1083": {
   "name": "File and Directory Discovery",
   "tactics": [
    "discovery"
   ]
  },
  "T1087.001": {
   "name": "Local Account",
   "tactics": [
    "discovery"
   ]
  },
  "T1087.002": {
   "name": "Domain Account",
   "tactics": [
    "discovery"
   ]
  },
  "T1087.003": {
   "name": "Email Account",
   "tactics": [
    "discovery"
   ]
  },
  "T1087.004": {
   "name": "Cloud Account",
   "tactics": [
    "discovery"
   ]
  },
  "T1090": {
   "name": "Proxy",
   "tactics": [
    "command-and-control"
   ]
  },
  "T1090.001": {
   "name": "Internal Proxy",
   "tactics": [
    "command-and-control"
   ]
  },
  "T1090.002": {
   "name": "External Proxy",
   "tactics": [
    "command-and-control"
   ]
  },
  "T1090.003": {
   "name": "Multi-hop Proxy",
   "tactics": [
    "command-and-control"
   ]
  },
  "T1090.004": {
   "name": "Domain Fronting",
   "tactics": [
    "command-and-control"
   ]
  },
  "T1091": {
   "name": "Replication Through Removable Media",
   "tactics": [
    "lateral-movement",
    "initial-access"
   ]
  },
  "T1092": {
   "name": "Communication Through Removable Media",
   "tactics": [
    "command-and-control"
   ]
  },
  "T1095": {
   "name": "Non-Application Layer Protocol",
   "tactics": [
    "command-and-control"
   ]
  },
  "T1098.001": {
   "name": "Additional Cloud Credentials",
   "tactics": [
    "persistence",
    "privilege-escalation"
   ]
  },
  "T1098.002": {
   "name": "Additional Email Delegate Permissions",
   "tactics": [
    "persistence",
    "privilege-escalation"
   ]
  },
  "T1098.005": {
   "name": "Device Registration",
   "tactics": [
    "persistence",
    "privilege-escalation"
   ]
  },
  "T1102": {
   "name": "Web Service",
   "tactics": [
    "command-and-control"
   ]
  },
  "T1102.002": {
   "name": "Bidirectional Communication",
   "tactics": [
    "command-and-control"
   ]
  },
  "T1102.003": {
   "name": "One-Way Communication",
   "tactics": [
    "command-and-control"
   ]
  },
  "T1105": {
   "name": "Ingress Tool Transfer",
   "tactics": [
    "command-and-control"
   ]
  },
  "T1106": {
   "name": "Native API",
   "tactics": [
    "execution"
   ]
  },
  "T1110": {
   "name": "Brute Force",
   "tactics": [
    "credential-access"
   ]
  },
  "T1110.001": {
   "name": "Password Guessing",
   "tactics": [
    "credential-access"
   ]
  },
  "T1110.003": {
   "name": "Password Spraying",
   "tactics": [
    "credential-access"
   ]
  },
  "T1112": {
   "name": "Modify Registry",
   "tactics": [
    "defense-impairment",
    "persistence"
   ]
  },
  "T1113": {
   "name": "Screen Capture",
   "tactics": [
    "collection"
   ]
  },
  "T1114": {
   "name": "Email Collection",
   "tactics": [
    "collection"
   ]
  },
  "T1114.002": {
   "name": "Remote Email Collection",
   "tactics": [
    "collection"
   ]
  },
  "T1114.003": {
   "name": "Email Forwarding Rule",
   "tactics": [
    "collection"
   ]
  },
  "T1119": {
   "name": "Automated Collection",
   "tactics": [
    "collection"
   ]
  },
  "T1120": {
   "name": "Peripheral Device Discovery",
   "tactics": [
    "discovery"
   ]
  },
  "T1124": {
   "name": "System Time Discovery",
   "tactics": [
    "discovery"
   ]
  },
  "T1125": {
   "name": "Video Capture",
   "tactics": [
    "collection"
   ]
  },
  "T1132.001": {
   "name": "Standard Encoding",
   "tactics": [
    "command-and-control"
   ]
  },
  "T1133": {
   "name": "External Remote Services",
   "tactics": [
    "persistence",
    "initial-access"
   ]
  },
  "T1134.001": {
   "name": "Token Impersonation/Theft",
   "tactics": [
    "stealth",
    "privilege-escalation"
   ]
  },
  "T1134.002": {
   "name": "Create Process with Token",
   "tactics": [
    "stealth",
    "privilege-escalation"
   ]
  },
  "T1135": {
   "name": "Network Share Discovery",
   "tactics": [
    "discovery"
   ]
  },
  "T1136.003": {
   "name": "Cloud Account",
   "tactics": [
    "persistence"
   ]
  },
  "T1137": {
   "name": "Office Application Startup",
   "tactics": [
    "persistence"
   ]
  },
  "T1137.002": {
   "name": "Office Test",
   "tactics": [
    "persistence"
   ]
  },
  "T1140": {
   "name": "Deobfuscate/Decode Files or Information",
   "tactics": [
    "stealth"
   ]
  },
  "T1189": {
   "name": "Drive-by Compromise",
   "tactics": [
    "initial-access"
   ]
  },
  "T1190": {
   "name": "Exploit Public-Facing Application",
   "tactics": [
    "initial-access"
   ]
  },
  "T1195": {
   "name": "Supply Chain Compromise",
   "tactics": [
    "initial-access"
   ]
  },
  "T1195.002": {
   "name": "Compromise Software Supply Chain",
   "tactics": [
    "initial-access"
   ]
  },
  "T1199": {
   "name": "Trusted Relationship",
   "tactics": [
    "initial-access"
   ]
  },
  "T1201": {
   "name": "Password Policy Discovery",
   "tactics": [
    "discovery"
   ]
  },
  "T1203": {
   "name": "Exploitation for Client Execution",
   "tactics": [
    "execution"
   ]
  },
  "T1204.001": {
   "name": "Malicious Link",
   "tactics": [
    "execution"
   ]
  },
  "T1204.002": {
   "name": "Malicious File",
   "tactics": [
    "execution"
   ]
  },
  "T1210": {
   "name": "Exploitation of Remote Services",
   "tactics": [
    "lateral-movement"
   ]
  },
  "T1211": {
   "name": "Exploitation for Stealth",
   "tactics": [
    "stealth"
   ]
  },
  "T1213": {
   "name": "Data from Information Repositories",
   "tactics": [
    "collection"
   ]
  },
  "T1213.002": {
   "name": "Sharepoint",
   "tactics": [
    "collection"
   ]
  },
  "T1213.006": {
   "name": "Databases",
   "tactics": [
    "collection"
   ]
  },
  "T1218.005": {
   "name": "Mshta",
   "tactics": [
    "stealth"
   ]
  },
  "T1218.011": {
   "name": "Rundll32",
   "tactics": [
    "stealth"
   ]
  },
  "T1219": {
   "name": "Remote Access Tools",
   "tactics": [
    "command-and-control"
   ]
  },
  "T1221": {
   "name": "Template Injection",
   "tactics": [
    "stealth"
   ]
  },
  "T1480": {
   "name": "Execution Guardrails",
   "tactics": [
    "stealth"
   ]
  },
  "T1485": {
   "name": "Data Destruction",
   "tactics": [
    "impact"
   ]
  },
  "T1486": {
   "name": "Data Encrypted for Impact",
   "tactics": [
    "impact"
   ]
  },
  "T1489": {
   "name": "Service Stop",
   "tactics": [
    "impact"
   ]
  },
  "T1490": {
   "name": "Inhibit System Recovery",
   "tactics": [
    "impact"
   ]
  },
  "T1491.001": {
   "name": "Internal Defacement",
   "tactics": [
    "impact"
   ]
  },
  "T1491.002": {
   "name": "External Defacement",
   "tactics": [
    "impact"
   ]
  },
  "T1495": {
   "name": "Firmware Corruption",
   "tactics": [
    "impact"
   ]
  },
  "T1497.001": {
   "name": "System Checks",
   "tactics": [
    "stealth",
    "discovery"
   ]
  },
  "T1498": {
   "name": "Network Denial of Service",
   "tactics": [
    "impact"
   ]
  },
  "T1499": {
   "name": "Endpoint Denial of Service",
   "tactics": [
    "impact"
   ]
  },
  "T1505.003": {
   "name": "Web Shell",
   "tactics": [
    "persistence"
   ]
  },
  "T1518.001": {
   "name": "Security Software Discovery",
   "tactics": [
    "discovery"
   ]
  },
  "T1528": {
   "name": "Steal Application Access Token",
   "tactics": [
    "credential-access"
   ]
  },
  "T1530": {
   "name": "Data from Cloud Storage",
   "tactics": [
    "collection"
   ]
  },
  "T1534": {
   "name": "Internal Spearphishing",
   "tactics": [
    "lateral-movement"
   ]
  },
  "T1539": {
   "name": "Steal Web Session Cookie",
   "tactics": [
    "credential-access"
   ]
  },
  "T1542.003": {
   "name": "Bootkit",
   "tactics": [
    "stealth",
    "persistence"
   ]
  },
  "T1543.003": {
   "name": "Windows Service",
   "tactics": [
    "persistence",
    "privilege-escalation"
   ]
  },
  "T1546.003": {
   "name": "Windows Management Instrumentation Event Subscription",
   "tactics": [
    "privilege-escalation",
    "persistence"
   ]
  },
  "T1546.008": {
   "name": "Accessibility Features",
   "tactics": [
    "privilege-escalation",
    "persistence"
   ]
  },
  "T1546.013": {
   "name": "PowerShell Profile",
   "tactics": [
    "privilege-escalation",
    "persistence"
   ]
  },
  "T1546.015": {
   "name": "Component Object Model Hijacking",
   "tactics": [
    "privilege-escalation",
    "persistence"
   ]
  },
  "T1547.001": {
   "name": "Registry Run Keys / Startup Folder",
   "tactics": [
    "persistence",
    "privilege-escalation"
   ]
  },
  "T1547.004": {
   "name": "Winlogon Helper DLL",
   "tactics": [
    "persistence",
    "privilege-escalation"
   ]
  },
  "T1548.002": {
   "name": "Bypass User Account Control",
   "tactics": [
    "privilege-escalation"
   ]
  },
  "T1550.001": {
   "name": "Application Access Token",
   "tactics": [
    "lateral-movement"
   ]
  },
  "T1550.002": {
   "name": "Pass the Hash",
   "tactics": [
    "lateral-movement"
   ]
  },
  "T1550.003": {
   "name": "Pass the Ticket",
   "tactics": [
    "lateral-movement"
   ]
  },
  "T1550.004": {
   "name": "Web Session Cookie",
   "tactics": [
    "lateral-movement"
   ]
  },
  "T1552.001": {
   "name": "Credentials In Files",
   "tactics": [
    "credential-access"
   ]
  },
  "T1553.005": {
   "name": "Mark-of-the-Web Bypass",
   "tactics": [
    "defense-impairment"
   ]
  },
  "T1553.006": {
   "name": "Code Signing Policy Modification",
   "tactics": [
    "defense-impairment"
   ]
  },
  "T1555.003": {
   "name": "Credentials from Web Browsers",
   "tactics": [
    "credential-access"
   ]
  },
  "T1555.004": {
   "name": "Windows Credential Manager",
   "tactics": [
    "credential-access"
   ]
  },
  "T1556.007": {
   "name": "Hybrid Identity",
   "tactics": [
    "defense-impairment",
    "persistence",
    "credential-access"
   ]
  },
  "T1557.004": {
   "name": "Evil Twin",
   "tactics": [
    "credential-access",
    "collection"
   ]
  },
  "T1559.001": {
   "name": "Component Object Model",
   "tactics": [
    "execution"
   ]
  },
  "T1559.002": {
   "name": "Dynamic Data Exchange",
   "tactics": [
    "execution"
   ]
  },
  "T1560": {
   "name": "Archive Collected Data",
   "tactics": [
    "collection"
   ]
  },
  "T1560.001": {
   "name": "Archive via Utility",
   "tactics": [
    "collection"
   ]
  },
  "T1560.002": {
   "name": "Archive via Library",
   "tactics": [
    "collection"
   ]
  },
  "T1561.001": {
   "name": "Disk Content Wipe",
   "tactics": [
    "impact"
   ]
  },
  "T1561.002": {
   "name": "Disk Structure Wipe",
   "tactics": [
    "impact"
   ]
  },
  "T1564.001": {
   "name": "Hidden Files and Directories",
   "tactics": [
    "stealth"
   ]
  },
  "T1564.003": {
   "name": "Hidden Window",
   "tactics": [
    "stealth"
   ]
  },
  "T1564.012": {
   "name": "File/Path Exclusions",
   "tactics": [
    "stealth"
   ]
  },
  "T1566": {
   "name": "Phishing",
   "tactics": [
    "initial-access"
   ]
  },
  "T1566.001": {
   "name": "Spearphishing Attachment",
   "tactics": [
    "initial-access"
   ]
  },
  "T1566.002": {
   "name": "Spearphishing Link",
   "tactics": [
    "initial-access"
   ]
  },
  "T1566.003": {
   "name": "Spearphishing via Service",
   "tactics": [
    "initial-access"
   ]
  },
  "T1567": {
   "name": "Exfiltration Over Web Service",
   "tactics": [
    "exfiltration"
   ]
  },
  "T1567.002": {
   "name": "Exfiltration to Cloud Storage",
   "tactics": [
    "exfiltration"
   ]
  },
  "T1568": {
   "name": "Dynamic Resolution",
   "tactics": [
    "command-and-control"
   ]
  },
  "T1568.001": {
   "name": "Fast Flux DNS",
   "tactics": [
    "command-and-control"
   ]
  },
  "T1570": {
   "name": "Lateral Tool Transfer",
   "tactics": [
    "lateral-movement"
   ]
  },
  "T1571": {
   "name": "Non-Standard Port",
   "tactics": [
    "command-and-control"
   ]
  },
  "T1572": {
   "name": "Protocol Tunneling",
   "tactics": [
    "command-and-control"
   ]
  },
  "T1573": {
   "name": "Encrypted Channel",
   "tactics": [
    "command-and-control"
   ]
  },
  "T1573.001": {
   "name": "Symmetric Cryptography",
   "tactics": [
    "command-and-control"
   ]
  },
  "T1573.002": {
   "name": "Asymmetric Cryptography",
   "tactics": [
    "command-and-control"
   ]
  },
  "T1574.001": {
   "name": "DLL",
   "tactics": [
    "stealth",
    "execution"
   ]
  },
  "T1583": {
   "name": "Acquire Infrastructure",
   "tactics": [
    "resource-development"
   ]
  },
  "T1583.001": {
   "name": "Domains",
   "tactics": [
    "resource-development"
   ]
  },
  "T1583.003": {
   "name": "Virtual Private Server",
   "tactics": [
    "resource-development"
   ]
  },
  "T1583.004": {
   "name": "Server",
   "tactics": [
    "resource-development"
   ]
  },
  "T1583.006": {
   "name": "Web Services",
   "tactics": [
    "resource-development"
   ]
  },
  "T1584.003": {
   "name": "Virtual Private Server",
   "tactics": [
    "resource-development"
   ]
  },
  "T1584.004": {
   "name": "Server",
   "tactics": [
    "resource-development"
   ]
  },
  "T1584.005": {
   "name": "Botnet",
   "tactics": [
    "resource-development"
   ]
  },
  "T1584.006": {
   "name": "Web Services",
   "tactics": [
    "resource-development"
   ]
  },
  "T1584.008": {
   "name": "Network Devices",
   "tactics": [
    "resource-development"
   ]
  },
  "T1585": {
   "name": "Establish Accounts",
   "tactics": [
    "resource-development"
   ]
  },
  "T1585.001": {
   "name": "Social Media Accounts",
   "tactics": [
    "resource-development"
   ]
  },
  "T1585.002": {
   "name": "Email Accounts",
   "tactics": [
    "resource-development"
   ]
  },
  "T1586.001": {
   "name": "Social Media Accounts",
   "tactics": [
    "resource-development"
   ]
  },
  "T1586.002": {
   "name": "Email Accounts",
   "tactics": [
    "resource-development"
   ]
  },
  "T1586.003": {
   "name": "Cloud Accounts",
   "tactics": [
    "resource-development"
   ]
  },
  "T1587.001": {
   "name": "Malware",
   "tactics": [
    "resource-development"
   ]
  },
  "T1587.003": {
   "name": "Digital Certificates",
   "tactics": [
    "resource-development"
   ]
  },
  "T1588.001": {
   "name": "Malware",
   "tactics": [
    "resource-development"
   ]
  },
  "T1588.002": {
   "name": "Tool",
   "tactics": [
    "resource-development"
   ]
  },
  "T1588.005": {
   "name": "Exploits",
   "tactics": [
    "resource-development"
   ]
  },
  "T1588.006": {
   "name": "Vulnerabilities",
   "tactics": [
    "resource-development"
   ]
  },
  "T1588.007": {
   "name": "Artificial Intelligence",
   "tactics": [
    "resource-development"
   ]
  },
  "T1589": {
   "name": "Gather Victim Identity Information",
   "tactics": [
    "reconnaissance"
   ]
  },
  "T1589.001": {
   "name": "Credentials",
   "tactics": [
    "reconnaissance"
   ]
  },
  "T1589.002": {
   "name": "Email Addresses",
   "tactics": [
    "reconnaissance"
   ]
  },
  "T1589.003": {
   "name": "Employee Names",
   "tactics": [
    "reconnaissance"
   ]
  },
  "T1590.001": {
   "name": "Domain Properties",
   "tactics": [
    "reconnaissance"
   ]
  },
  "T1591": {
   "name": "Gather Victim Org Information",
   "tactics": [
    "reconnaissance"
   ]
  },
  "T1591.002": {
   "name": "Business Relationships",
   "tactics": [
    "reconnaissance"
   ]
  },
  "T1592.002": {
   "name": "Software",
   "tactics": [
    "reconnaissance"
   ]
  },
  "T1593": {
   "name": "Search Open Websites/Domains",
   "tactics": [
    "reconnaissance"
   ]
  },
  "T1594": {
   "name": "Search Victim-Owned Websites",
   "tactics": [
    "reconnaissance"
   ]
  },
  "T1595": {
   "name": "Active Scanning",
   "tactics": [
    "reconnaissance"
   ]
  },
  "T1595.001": {
   "name": "Scanning IP Blocks",
   "tactics": [
    "reconnaissance"
   ]
  },
  "T1595.002": {
   "name": "Vulnerability Scanning",
   "tactics": [
    "reconnaissance"
   ]
  },
  "T1596": {
   "name": "Search Open Technical Databases",
   "tactics": [
    "reconnaissance"
   ]
  },
  "T1598": {
   "name": "Phishing for Information",
   "tactics": [
    "reconnaissance"
   ]
  },
  "T1598.002": {
   "name": "Spearphishing Attachment",
   "tactics": [
    "reconnaissance"
   ]
  },
  "T1598.003": {
   "name": "Spearphishing Link",
   "tactics": [
    "reconnaissance"
   ]
  },
  "T1606.002": {
   "name": "SAML Tokens",
   "tactics": [
    "credential-access"
   ]
  },
  "T1608.001": {
   "name": "Upload Malware",
   "tactics": [
    "resource-development"
   ]
  },
  "T1615": {
   "name": "Group Policy Discovery",
   "tactics": [
    "discovery"
   ]
  },
  "T1620": {
   "name": "Reflective Code Loading",
   "tactics": [
    "stealth"
   ]
  },
  "T1621": {
   "name": "Multi-Factor Authentication Request Generation",
   "tactics": [
    "credential-access"
   ]
  },
  "T1649": {
   "name": "Steal or Forge Authentication Certificates",
   "tactics": [
    "credential-access"
   ]
  },
  "T1651": {
   "name": "Cloud Administration Command",
   "tactics": [
    "execution"
   ]
  },
  "T1654": {
   "name": "Log Enumeration",
   "tactics": [
    "discovery"
   ]
  },
  "T1665": {
   "name": "Hide Infrastructure",
   "tactics": [
    "command-and-control"
   ]
  },
  "T1669": {
   "name": "Wi-Fi Networks",
   "tactics": [
    "initial-access"
   ]
  },
  "T1684.001": {
   "name": "Impersonation",
   "tactics": [
    "stealth"
   ]
  },
  "T1685": {
   "name": "Disable or Modify Tools",
   "tactics": [
    "defense-impairment"
   ]
  },
  "T1685.002": {
   "name": "Disable or Modify Cloud Log",
   "tactics": [
    "defense-impairment"
   ]
  },
  "T1685.005": {
   "name": "Clear Windows Event Logs",
   "tactics": [
    "defense-impairment"
   ]
  }
 },
 "organizations": [
  {
   "id": "gru",
   "service": "GRU",
   "name": "GRU",
   "full_name": "Main Directorate of the General Staff of the Armed Forces (GU, still widely called GRU)",
   "kind": "state",
   "reports_to": "Chief of the General Staff / Ministry of Defence",
   "mission": "Russia's military intelligence service. Collects strategic and operational intelligence for the armed forces and conducts covert action abroad, including sabotage and influence operations.\n",
   "cyber_role": "Russia's most aggressive cyber actor and the source of nearly all of its destructive operations. Combines espionage, hack-and-leak, sabotage of critical infrastructure, and deniable fronts posing as hacktivists. Its cyber units operate as an extension of military power.\n",
   "notes": "Officially renamed GU in 2010, but \"GRU\" remains standard usage.\n",
   "actor_ids": [
    "apt28",
    "sandworm",
    "ember_bear"
   ]
  },
  {
   "id": "svr",
   "service": "SVR",
   "name": "SVR",
   "full_name": "Foreign Intelligence Service of the Russian Federation",
   "kind": "state",
   "reports_to": "President of the Russian Federation",
   "mission": "Russia's civilian foreign intelligence service, successor to the KGB's First Chief Directorate. Collects political, economic, and technological intelligence abroad.\n",
   "cyber_role": "Patient, stealthy strategic espionage. Prioritizes long-term access to governments, diplomats, and the technology and cloud providers that serve them, and avoids disruptive or destructive activity that would expose that access.\n",
   "notes": null,
   "actor_ids": [
    "apt29"
   ]
  },
  {
   "id": "fsb",
   "service": "FSB",
   "name": "FSB",
   "full_name": "Federal Security Service of the Russian Federation",
   "kind": "state",
   "reports_to": "President of the Russian Federation",
   "mission": "Russia's main domestic security and counterintelligence service, successor to the KGB's domestic directorates. Also runs intelligence operations in the former Soviet states and holds signals intelligence and information-security responsibilities.\n",
   "cyber_role": "Broad and varied: from Turla's highly sophisticated espionage, to Gamaredon's high-volume collection against Ukraine, to Star Blizzard's credential phishing of Western political figures. Combines intelligence collection with influence aims.\n",
   "notes": null,
   "actor_ids": [
    "turla",
    "gamaredon",
    "star_blizzard"
   ]
  },
  {
   "id": "hacktivist",
   "service": "Hacktivist",
   "name": "Hacktivist ecosystem",
   "full_name": "Pro-Russian hacktivist groups and front personas",
   "kind": "non-state",
   "reports_to": null,
   "mission": "Self-described patriotic volunteer groups that attack the states, companies, and institutions they see as hostile to Russia, mainly through DDoS, defacements, data leaks, and claimed attacks on industrial systems.\n",
   "cyber_role": "Noisy, publicity-driven disruption with high propaganda value and usually low technical impact. The line between genuine volunteers and state operations is blurred: some personas have been linked to GRU units and used as deniable fronts. Every claim needs independent corroboration.\n",
   "notes": "Treat this as a category, not a single organization. Each group's link to the state is assessed separately in its attribution confidence rating.\n",
   "actor_ids": [
    "noname05716",
    "carr",
    "killnet"
   ]
  }
 ],
 "generated": "2026-12-09 06:18 UTC",
 "attack_version": "20.1",
 "actors": [
  {
   "id": "apt28",
   "name": "APT28",
   "unit": "85th GTsSS, Military Unit 26165",
   "attribution_confidence": "high",
   "attribution_basis": "US DOJ indictments (2018) name Unit 26165 officers; corroborated by UK NCSC, German and Dutch government attributions.\n",
   "attack_id": "G0007",
   "extra_aliases": [],
   "strategic_purpose": "Military intelligence collection and hack-and-leak operations against NATO governments, militaries, political parties, and international bodies whose decisions constrain Russia (e.g., anti-doping, chemical weapons investigations). Since 2022, heavy focus on logistics and technology supporting military aid to Ukraine.\n",
   "priority_targets": [
    "UA",
    "US",
    "DE",
    "FR",
    "PL",
    "GB",
    "NL"
   ],
   "priority_sectors": [
    "government",
    "military",
    "political",
    "logistics",
    "international-org"
   ],
   "org_id": "gru",
   "service": "GRU",
   "type": "state",
   "aliases": [
    "APT28",
    "IRON TWILIGHT",
    "SNAKEMACKEREL",
    "Swallowtail",
    "Group 74",
    "Sednit",
    "Sofacy",
    "Pawn Storm",
    "Fancy Bear",
    "STRONTIUM",
    "Tsar Team",
    "Threat Group-4127",
    "TG-4127",
    "Forest Blizzard",
    "FROZENLAKE",
    "GruesomeLarch"
   ],
   "attack_techniques": [
    "T1001.001",
    "T1003",
    "T1003.001",
    "T1003.003",
    "T1005",
    "T1014",
    "T1021.002",
    "T1025",
    "T1027.013",
    "T1030",
    "T1036",
    "T1036.005",
    "T1037.001",
    "T1039",
    "T1040",
    "T1048.002",
    "T1056.001",
    "T1057",
    "T1059.001",
    "T1059.003",
    "T1068",
    "T1070.004",
    "T1070.006",
    "T1071.001",
    "T1071.003",
    "T1074.001",
    "T1074.002",
    "T1078",
    "T1078.004",
    "T1083",
    "T1090.002",
    "T1090.003",
    "T1091",
    "T1092",
    "T1098.002",
    "T1102.002",
    "T1105",
    "T1110",
    "T1110.001",
    "T1110.003",
    "T1113",
    "T1114.002",
    "T1119",
    "T1120",
    "T1133",
    "T1134.001",
    "T1137.002",
    "T1140",
    "T1189",
    "T1190",
    "T1199",
    "T1203",
    "T1204.001",
    "T1204.002",
    "T1210",
    "T1211",
    "T1213",
    "T1213.002",
    "T1218.011",
    "T1221",
    "T1498",
    "T1505.003",
    "T1528",
    "T1542.003",
    "T1546.015",
    "T1547.001",
    "T1550.001",
    "T1550.002",
    "T1557.004",
    "T1559.002",
    "T1560",
    "T1560.001",
    "T1564.001",
    "T1564.003",
    "T1566.001",
    "T1567",
    "T1573.001",
    "T1583.001",
    "T1583.003",
    "T1583.006",
    "T1584.008",
    "T1586.002",
    "T1588.002",
    "T1588.007",
    "T1589.001",
    "T1591",
    "T1595.002",
    "T1596",
    "T1598",
    "T1598.003",
    "T1669",
    "T1684.001",
    "T1685.005"
   ],
   "malware": [],
   "attack_software": [
    {
     "id": "S0045",
     "url": "https://attack.mitre.org/software/S0045/",
     "name": "ADVSTORESHELL",
     "type": "malware",
     "aliases": [
      "AZZY",
      "EVILTOSS",
      "NETUI",
      "Sedreco"
     ]
    },
    {
     "id": "S0351",
     "url": "https://attack.mitre.org/software/S0351/",
     "name": "Cannon",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0160",
     "url": "https://attack.mitre.org/software/S0160/",
     "name": "certutil",
     "type": "tool",
     "aliases": [
      "certutil.exe"
     ]
    },
    {
     "id": "S0023",
     "url": "https://attack.mitre.org/software/S0023/",
     "name": "CHOPSTICK",
     "type": "malware",
     "aliases": [
      "Backdoor.SofacyX",
      "SPLM",
      "Xagent",
      "X-Agent",
      "webhp"
     ]
    },
    {
     "id": "S1205",
     "url": "https://attack.mitre.org/software/S1205/",
     "name": "cipher.exe",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0137",
     "url": "https://attack.mitre.org/software/S0137/",
     "name": "CORESHELL",
     "type": "malware",
     "aliases": [
      "Sofacy",
      "SOURFACE"
     ]
    },
    {
     "id": "S0243",
     "url": "https://attack.mitre.org/software/S0243/",
     "name": "DealersChoice",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0134",
     "url": "https://attack.mitre.org/software/S0134/",
     "name": "Downdelph",
     "type": "malware",
     "aliases": [
      "Delphacy"
     ]
    },
    {
     "id": "S0502",
     "url": "https://attack.mitre.org/software/S0502/",
     "name": "Drovorub",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0193",
     "url": "https://attack.mitre.org/software/S0193/",
     "name": "Forfiles",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0410",
     "url": "https://attack.mitre.org/software/S0410/",
     "name": "Fysbis",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0135",
     "url": "https://attack.mitre.org/software/S0135/",
     "name": "HIDEDRV",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0044",
     "url": "https://attack.mitre.org/software/S0044/",
     "name": "JHUHUGIT",
     "type": "malware",
     "aliases": [
      "Trojan.Sofacy",
      "Seduploader",
      "JKEYSKW",
      "Sednit",
      "GAMEFISH",
      "SofacyCarberp"
     ]
    },
    {
     "id": "S0250",
     "url": "https://attack.mitre.org/software/S0250/",
     "name": "Koadic",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0162",
     "url": "https://attack.mitre.org/software/S0162/",
     "name": "Komplex",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S9035",
     "url": "https://attack.mitre.org/software/S9035/",
     "name": "LAMEHUG",
     "type": "malware",
     "aliases": [
      "PROMPTSTEAL"
     ]
    },
    {
     "id": "S0397",
     "url": "https://attack.mitre.org/software/S0397/",
     "name": "LoJax",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0002",
     "url": "https://attack.mitre.org/software/S0002/",
     "name": "Mimikatz",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0039",
     "url": "https://attack.mitre.org/software/S0039/",
     "name": "Net",
     "type": "tool",
     "aliases": [
      "net.exe"
     ]
    },
    {
     "id": "S0138",
     "url": "https://attack.mitre.org/software/S0138/",
     "name": "OLDBAIT",
     "type": "malware",
     "aliases": [
      "Sasfis"
     ]
    },
    {
     "id": "S1187",
     "url": "https://attack.mitre.org/software/S1187/",
     "name": "reGeorg",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0174",
     "url": "https://attack.mitre.org/software/S0174/",
     "name": "Responder",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0183",
     "url": "https://attack.mitre.org/software/S0183/",
     "name": "Tor",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0136",
     "url": "https://attack.mitre.org/software/S0136/",
     "name": "USBStealer",
     "type": "malware",
     "aliases": [
      "USB Stealer",
      "Win32/USBStealer"
     ]
    },
    {
     "id": "S0645",
     "url": "https://attack.mitre.org/software/S0645/",
     "name": "Wevtutil",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0191",
     "url": "https://attack.mitre.org/software/S0191/",
     "name": "Winexe",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0161",
     "url": "https://attack.mitre.org/software/S0161/",
     "name": "XAgentOSX",
     "type": "malware",
     "aliases": [
      "OSX.Sofacy"
     ]
    },
    {
     "id": "S0117",
     "url": "https://attack.mitre.org/software/S0117/",
     "name": "XTunnel",
     "type": "malware",
     "aliases": [
      "Trojan.Shunnael",
      "X-Tunnel",
      "XAPS"
     ]
    },
    {
     "id": "S0251",
     "url": "https://attack.mitre.org/software/S0251/",
     "name": "Zebrocy",
     "type": "malware",
     "aliases": [
      "Zekapab"
     ]
    }
   ],
   "attack_url": "https://attack.mitre.org/groups/G0007/",
   "observed_techniques": [
    "T1078",
    "T1090",
    "T1110.003",
    "T1190",
    "T1560",
    "T1566",
    "T1566.002",
    "T1584.008",
    "T1669"
   ]
  },
  {
   "id": "sandworm",
   "name": "Sandworm",
   "unit": "GTsST, Military Unit 74455",
   "attribution_confidence": "high",
   "attribution_basis": "US DOJ indictment (Oct 2020) of six Unit 74455 officers for NotPetya, Olympic Destroyer, and Ukraine grid attacks; UK and EU attributions.\n",
   "attack_id": "G0034",
   "extra_aliases": [],
   "strategic_purpose": "Russia's primary destructive cyber capability. Disrupts critical infrastructure (energy, telecoms) in Ukraine, often timed with kinetic or political pressure, and conducts signaling operations against states that challenge Russia. Linked to hacktivist personas used for deniable disruption.\n",
   "priority_targets": [
    "UA",
    "GE",
    "US",
    "FR",
    "KR"
   ],
   "priority_sectors": [
    "energy",
    "telecoms",
    "government",
    "media",
    "logistics"
   ],
   "org_id": "gru",
   "service": "GRU",
   "type": "state",
   "aliases": [
    "Sandworm Team",
    "ELECTRUM",
    "Telebots",
    "IRON VIKING",
    "BlackEnergy (Group)",
    "Quedagh",
    "Voodoo Bear",
    "IRIDIUM",
    "Seashell Blizzard",
    "FROZENBARENTS",
    "APT44"
   ],
   "attack_techniques": [
    "T1003.001",
    "T1003.003",
    "T1005",
    "T1018",
    "T1021.002",
    "T1027",
    "T1027.010",
    "T1033",
    "T1036",
    "T1036.005",
    "T1040",
    "T1041",
    "T1047",
    "T1049",
    "T1053.005",
    "T1056.001",
    "T1059.001",
    "T1059.005",
    "T1070.004",
    "T1071.001",
    "T1072",
    "T1078",
    "T1078.002",
    "T1082",
    "T1083",
    "T1087.002",
    "T1087.003",
    "T1090",
    "T1102.002",
    "T1105",
    "T1106",
    "T1132.001",
    "T1133",
    "T1140",
    "T1190",
    "T1195",
    "T1195.002",
    "T1199",
    "T1203",
    "T1204.001",
    "T1204.002",
    "T1213.006",
    "T1218.011",
    "T1219",
    "T1485",
    "T1486",
    "T1489",
    "T1490",
    "T1491.002",
    "T1499",
    "T1505.003",
    "T1539",
    "T1555.003",
    "T1561.002",
    "T1566.001",
    "T1566.002",
    "T1570",
    "T1571",
    "T1583",
    "T1583.001",
    "T1583.004",
    "T1584.004",
    "T1584.005",
    "T1585.001",
    "T1585.002",
    "T1586.001",
    "T1587.001",
    "T1588.002",
    "T1588.006",
    "T1589.002",
    "T1589.003",
    "T1590.001",
    "T1591.002",
    "T1592.002",
    "T1593",
    "T1594",
    "T1595.002",
    "T1598.003",
    "T1608.001"
   ],
   "malware": [],
   "attack_software": [
    {
     "id": "S1167",
     "url": "https://attack.mitre.org/software/S1167/",
     "name": "AcidPour",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S1125",
     "url": "https://attack.mitre.org/software/S1125/",
     "name": "AcidRain",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0606",
     "url": "https://attack.mitre.org/software/S0606/",
     "name": "Bad Rabbit",
     "type": "malware",
     "aliases": [
      "Win32/Diskcoder.D"
     ]
    },
    {
     "id": "S0089",
     "url": "https://attack.mitre.org/software/S0089/",
     "name": "BlackEnergy",
     "type": "malware",
     "aliases": [
      "Black Energy"
     ]
    },
    {
     "id": "S0154",
     "url": "https://attack.mitre.org/software/S0154/",
     "name": "Cobalt Strike",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0687",
     "url": "https://attack.mitre.org/software/S0687/",
     "name": "Cyclops Blink",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0363",
     "url": "https://attack.mitre.org/software/S0363/",
     "name": "Empire",
     "type": "tool",
     "aliases": [
      "EmPyre",
      "PowerShell Empire"
     ]
    },
    {
     "id": "S0401",
     "url": "https://attack.mitre.org/software/S0401/",
     "name": "Exaramel for Linux",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0343",
     "url": "https://attack.mitre.org/software/S0343/",
     "name": "Exaramel for Windows",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0342",
     "url": "https://attack.mitre.org/software/S0342/",
     "name": "GreyEnergy",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0357",
     "url": "https://attack.mitre.org/software/S0357/",
     "name": "Impacket",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0604",
     "url": "https://attack.mitre.org/software/S0604/",
     "name": "Industroyer",
     "type": "malware",
     "aliases": [
      "CRASHOVERRIDE",
      "Win32/Industroyer"
     ]
    },
    {
     "id": "S1072",
     "url": "https://attack.mitre.org/software/S1072/",
     "name": "Industroyer2",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0231",
     "url": "https://attack.mitre.org/software/S0231/",
     "name": "Invoke-PSImage",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S1190",
     "url": "https://attack.mitre.org/software/S1190/",
     "name": "Kapeka",
     "type": "malware",
     "aliases": [
      "KnuckleTouch"
     ]
    },
    {
     "id": "S0607",
     "url": "https://attack.mitre.org/software/S0607/",
     "name": "KillDisk",
     "type": "malware",
     "aliases": [
      "Win32/KillDisk.NBI",
      "Win32/KillDisk.NBH",
      "Win32/KillDisk.NBD",
      "Win32/KillDisk.NBC",
      "Win32/KillDisk.NBB"
     ]
    },
    {
     "id": "S0002",
     "url": "https://attack.mitre.org/software/S0002/",
     "name": "Mimikatz",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S1189",
     "url": "https://attack.mitre.org/software/S1189/",
     "name": "Neo-reGeorg",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0039",
     "url": "https://attack.mitre.org/software/S0039/",
     "name": "Net",
     "type": "tool",
     "aliases": [
      "net.exe"
     ]
    },
    {
     "id": "S0368",
     "url": "https://attack.mitre.org/software/S0368/",
     "name": "NotPetya",
     "type": "malware",
     "aliases": [
      "ExPetr",
      "Diskcoder.C",
      "GoldenEye",
      "Petrwrap",
      "Nyetya"
     ]
    },
    {
     "id": "S0365",
     "url": "https://attack.mitre.org/software/S0365/",
     "name": "Olympic Destroyer",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0598",
     "url": "https://attack.mitre.org/software/S0598/",
     "name": "P.A.S. Webshell",
     "type": "malware",
     "aliases": [
      "Fobushell"
     ]
    },
    {
     "id": "S0378",
     "url": "https://attack.mitre.org/software/S0378/",
     "name": "PoshC2",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S1058",
     "url": "https://attack.mitre.org/software/S1058/",
     "name": "Prestige",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0029",
     "url": "https://attack.mitre.org/software/S0029/",
     "name": "PsExec",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0195",
     "url": "https://attack.mitre.org/software/S0195/",
     "name": "SDelete",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S1010",
     "url": "https://attack.mitre.org/software/S1010/",
     "name": "VPNFilter",
     "type": "malware",
     "aliases": []
    }
   ],
   "attack_url": "https://attack.mitre.org/groups/G0034/",
   "observed_techniques": [
    "T1003.001",
    "T1021",
    "T1036",
    "T1053.005",
    "T1059",
    "T1078",
    "T1195.002",
    "T1210",
    "T1485",
    "T1486",
    "T1490",
    "T1491.002",
    "T1495",
    "T1543.003",
    "T1561.002",
    "T1566.001"
   ]
  },
  {
   "id": "ember_bear",
   "name": "Ember Bear",
   "unit": "Military Unit 29155",
   "attribution_confidence": "high",
   "attribution_basis": "Joint CISA/FBI/NSA advisory AA24-249A (Sept 2024) attributes WhisperGate and follow-on operations to GRU Unit 29155.\n",
   "attack_id": "G1003",
   "extra_aliases": [],
   "strategic_purpose": "Unit 29155 is historically known for sabotage and assassination operations abroad; its cyber arm conducts destructive attacks and espionage against Ukraine and NATO states supporting it, often paired with information operations.\n",
   "priority_targets": [
    "UA",
    "US",
    "PL",
    "CZ",
    "EE",
    "LV",
    "LT"
   ],
   "priority_sectors": [
    "government",
    "critical-infrastructure",
    "financial",
    "transportation"
   ],
   "org_id": "gru",
   "service": "GRU",
   "type": "state",
   "aliases": [
    "Ember Bear",
    "UNC2589",
    "Bleeding Bear",
    "DEV-0586",
    "Cadet Blizzard",
    "Frozenvista",
    "UAC-0056"
   ],
   "attack_techniques": [
    "T1003",
    "T1003.001",
    "T1003.002",
    "T1003.004",
    "T1005",
    "T1018",
    "T1021",
    "T1036",
    "T1036.005",
    "T1046",
    "T1047",
    "T1053.005",
    "T1059.001",
    "T1070.004",
    "T1071.004",
    "T1078.001",
    "T1090.003",
    "T1095",
    "T1110",
    "T1110.003",
    "T1112",
    "T1114",
    "T1119",
    "T1125",
    "T1133",
    "T1190",
    "T1195",
    "T1203",
    "T1210",
    "T1491.002",
    "T1505.003",
    "T1550.002",
    "T1552.001",
    "T1560",
    "T1561.002",
    "T1567.002",
    "T1570",
    "T1571",
    "T1572",
    "T1583",
    "T1583.003",
    "T1585",
    "T1588.001",
    "T1588.005",
    "T1595.001",
    "T1595.002",
    "T1654"
   ],
   "malware": [],
   "attack_software": [
    {
     "id": "S0521",
     "url": "https://attack.mitre.org/software/S0521/",
     "name": "BloodHound",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0488",
     "url": "https://attack.mitre.org/software/S0488/",
     "name": "CrackMapExec",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0357",
     "url": "https://attack.mitre.org/software/S0357/",
     "name": "Impacket",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0508",
     "url": "https://attack.mitre.org/software/S0508/",
     "name": "ngrok",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0598",
     "url": "https://attack.mitre.org/software/S0598/",
     "name": "P.A.S. Webshell",
     "type": "malware",
     "aliases": [
      "Fobushell"
     ]
    },
    {
     "id": "S0029",
     "url": "https://attack.mitre.org/software/S0029/",
     "name": "PsExec",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S1040",
     "url": "https://attack.mitre.org/software/S1040/",
     "name": "Rclone",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S1187",
     "url": "https://attack.mitre.org/software/S1187/",
     "name": "reGeorg",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0174",
     "url": "https://attack.mitre.org/software/S0174/",
     "name": "Responder",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S1018",
     "url": "https://attack.mitre.org/software/S1018/",
     "name": "Saint Bot",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0689",
     "url": "https://attack.mitre.org/software/S0689/",
     "name": "WhisperGate",
     "type": "malware",
     "aliases": []
    }
   ],
   "attack_url": "https://attack.mitre.org/groups/G1003/",
   "observed_techniques": [
    "T1190",
    "T1485",
    "T1491.002",
    "T1561.002",
    "T1595"
   ]
  },
  {
   "id": "apt29",
   "name": "APT29",
   "unit": "SVR (unit not publicly attributed)",
   "attribution_confidence": "high",
   "attribution_basis": "US White House formal attribution of SolarWinds to SVR (April 2021); UK NCSC and allied advisories.\n",
   "attack_id": "G0016",
   "extra_aliases": [],
   "strategic_purpose": "Long-term, stealthy strategic intelligence collection against foreign ministries, think tanks, and the technology providers that give access to them (supply chain, cloud identity). Prioritizes persistence over impact.\n",
   "priority_targets": [
    "US",
    "GB",
    "DE",
    "PL",
    "UA"
   ],
   "priority_sectors": [
    "government",
    "diplomatic",
    "technology",
    "think-tank"
   ],
   "org_id": "svr",
   "service": "SVR",
   "type": "state",
   "aliases": [
    "APT29",
    "IRON RITUAL",
    "IRON HEMLOCK",
    "NobleBaron",
    "Dark Halo",
    "NOBELIUM",
    "UNC2452",
    "YTTRIUM",
    "The Dukes",
    "Cozy Bear",
    "CozyDuke",
    "SolarStorm",
    "Blue Kitsune",
    "UNC3524",
    "Midnight Blizzard"
   ],
   "attack_techniques": [
    "T1003.002",
    "T1003.004",
    "T1005",
    "T1016.001",
    "T1021.007",
    "T1027.001",
    "T1027.002",
    "T1027.006",
    "T1036.005",
    "T1037",
    "T1037.004",
    "T1047",
    "T1053.005",
    "T1059.001",
    "T1059.006",
    "T1059.009",
    "T1068",
    "T1070.004",
    "T1070.006",
    "T1078",
    "T1078.003",
    "T1078.004",
    "T1087.004",
    "T1090.002",
    "T1090.003",
    "T1090.004",
    "T1098.002",
    "T1098.005",
    "T1105",
    "T1110.001",
    "T1110.003",
    "T1114.002",
    "T1133",
    "T1136.003",
    "T1190",
    "T1199",
    "T1203",
    "T1204.001",
    "T1204.002",
    "T1218.005",
    "T1505.003",
    "T1528",
    "T1546.003",
    "T1546.008",
    "T1547.001",
    "T1548.002",
    "T1550.003",
    "T1553.005",
    "T1556.007",
    "T1566.001",
    "T1566.002",
    "T1566.003",
    "T1568",
    "T1573",
    "T1583.006",
    "T1586.002",
    "T1586.003",
    "T1587.001",
    "T1587.003",
    "T1588.002",
    "T1595.002",
    "T1621",
    "T1649",
    "T1651",
    "T1665",
    "T1685.002"
   ],
   "malware": [],
   "attack_software": [
    {
     "id": "S0677",
     "url": "https://attack.mitre.org/software/S0677/",
     "name": "AADInternals",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0552",
     "url": "https://attack.mitre.org/software/S0552/",
     "name": "AdFind",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0521",
     "url": "https://attack.mitre.org/software/S0521/",
     "name": "BloodHound",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0635",
     "url": "https://attack.mitre.org/software/S0635/",
     "name": "BoomBox",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0054",
     "url": "https://attack.mitre.org/software/S0054/",
     "name": "CloudDuke",
     "type": "malware",
     "aliases": [
      "MiniDionis",
      "CloudLook"
     ]
    },
    {
     "id": "S0154",
     "url": "https://attack.mitre.org/software/S0154/",
     "name": "Cobalt Strike",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0050",
     "url": "https://attack.mitre.org/software/S0050/",
     "name": "CosmicDuke",
     "type": "malware",
     "aliases": [
      "TinyBaron",
      "BotgenStudios",
      "NemesisGemina"
     ]
    },
    {
     "id": "S0046",
     "url": "https://attack.mitre.org/software/S0046/",
     "name": "CozyCar",
     "type": "malware",
     "aliases": [
      "CozyDuke",
      "CozyBear",
      "Cozer",
      "EuroAPT"
     ]
    },
    {
     "id": "S0634",
     "url": "https://attack.mitre.org/software/S0634/",
     "name": "EnvyScout",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0512",
     "url": "https://attack.mitre.org/software/S0512/",
     "name": "FatDuke",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0661",
     "url": "https://attack.mitre.org/software/S0661/",
     "name": "FoggyWeb",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0049",
     "url": "https://attack.mitre.org/software/S0049/",
     "name": "GeminiDuke",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0597",
     "url": "https://attack.mitre.org/software/S0597/",
     "name": "GoldFinder",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0588",
     "url": "https://attack.mitre.org/software/S0588/",
     "name": "GoldMax",
     "type": "malware",
     "aliases": [
      "SUNSHUTTLE"
     ]
    },
    {
     "id": "S0037",
     "url": "https://attack.mitre.org/software/S0037/",
     "name": "HAMMERTOSS",
     "type": "malware",
     "aliases": [
      "HammerDuke",
      "NetDuke"
     ]
    },
    {
     "id": "S0357",
     "url": "https://attack.mitre.org/software/S0357/",
     "name": "Impacket",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0100",
     "url": "https://attack.mitre.org/software/S0100/",
     "name": "ipconfig",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0513",
     "url": "https://attack.mitre.org/software/S0513/",
     "name": "LiteDuke",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0175",
     "url": "https://attack.mitre.org/software/S0175/",
     "name": "meek",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0002",
     "url": "https://attack.mitre.org/software/S0002/",
     "name": "Mimikatz",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0051",
     "url": "https://attack.mitre.org/software/S0051/",
     "name": "MiniDuke",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0637",
     "url": "https://attack.mitre.org/software/S0637/",
     "name": "NativeZone",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0039",
     "url": "https://attack.mitre.org/software/S0039/",
     "name": "Net",
     "type": "tool",
     "aliases": [
      "net.exe"
     ]
    },
    {
     "id": "S0052",
     "url": "https://attack.mitre.org/software/S0052/",
     "name": "OnionDuke",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0048",
     "url": "https://attack.mitre.org/software/S0048/",
     "name": "PinchDuke",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0518",
     "url": "https://attack.mitre.org/software/S0518/",
     "name": "PolyglotDuke",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0150",
     "url": "https://attack.mitre.org/software/S0150/",
     "name": "POSHSPY",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0139",
     "url": "https://attack.mitre.org/software/S0139/",
     "name": "PowerDuke",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0029",
     "url": "https://attack.mitre.org/software/S0029/",
     "name": "PsExec",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S1084",
     "url": "https://attack.mitre.org/software/S1084/",
     "name": "QUIETEXIT",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0565",
     "url": "https://attack.mitre.org/software/S0565/",
     "name": "Raindrop",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0511",
     "url": "https://attack.mitre.org/software/S0511/",
     "name": "RegDuke",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S1187",
     "url": "https://attack.mitre.org/software/S1187/",
     "name": "reGeorg",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0684",
     "url": "https://attack.mitre.org/software/S0684/",
     "name": "ROADTools",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0195",
     "url": "https://attack.mitre.org/software/S0195/",
     "name": "SDelete",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0053",
     "url": "https://attack.mitre.org/software/S0053/",
     "name": "SeaDuke",
     "type": "malware",
     "aliases": [
      "SeaDaddy",
      "SeaDesk"
     ]
    },
    {
     "id": "S0589",
     "url": "https://attack.mitre.org/software/S0589/",
     "name": "Sibot",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0633",
     "url": "https://attack.mitre.org/software/S0633/",
     "name": "Sliver",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0516",
     "url": "https://attack.mitre.org/software/S0516/",
     "name": "SoreFang",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0559",
     "url": "https://attack.mitre.org/software/S0559/",
     "name": "SUNBURST",
     "type": "malware",
     "aliases": [
      "Solorigate"
     ]
    },
    {
     "id": "S0562",
     "url": "https://attack.mitre.org/software/S0562/",
     "name": "SUNSPOT",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0096",
     "url": "https://attack.mitre.org/software/S0096/",
     "name": "Systeminfo",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0057",
     "url": "https://attack.mitre.org/software/S0057/",
     "name": "Tasklist",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0560",
     "url": "https://attack.mitre.org/software/S0560/",
     "name": "TEARDROP",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0183",
     "url": "https://attack.mitre.org/software/S0183/",
     "name": "Tor",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0682",
     "url": "https://attack.mitre.org/software/S0682/",
     "name": "TrailBlazer",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0636",
     "url": "https://attack.mitre.org/software/S0636/",
     "name": "VaporRage",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0515",
     "url": "https://attack.mitre.org/software/S0515/",
     "name": "WellMail",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0514",
     "url": "https://attack.mitre.org/software/S0514/",
     "name": "WellMess",
     "type": "malware",
     "aliases": []
    }
   ],
   "attack_url": "https://attack.mitre.org/groups/G0016/",
   "observed_techniques": [
    "T1078.004",
    "T1098.001",
    "T1110.003",
    "T1195.002",
    "T1606.002"
   ]
  },
  {
   "id": "turla",
   "name": "Turla",
   "unit": "FSB Center 16",
   "attribution_confidence": "high",
   "attribution_basis": "US DOJ Operation MEDUSA announcement (May 2023) attributes Snake malware to FSB Center 16; joint Five Eyes advisory.\n",
   "attack_id": "G0010",
   "extra_aliases": [],
   "strategic_purpose": "Highly sophisticated, long-running espionage against foreign governments and embassies, known for hijacking other actors' infrastructure to obscure attribution.\n",
   "priority_targets": [
    "UA",
    "DE",
    "US",
    "FR",
    "KZ"
   ],
   "priority_sectors": [
    "government",
    "diplomatic",
    "military",
    "research"
   ],
   "org_id": "fsb",
   "service": "FSB",
   "type": "state",
   "aliases": [
    "Turla",
    "IRON HUNTER",
    "Group 88",
    "Waterbug",
    "WhiteBear",
    "Snake",
    "Krypton",
    "Venomous Bear",
    "Secret Blizzard",
    "BELUGASTURGEON"
   ],
   "attack_techniques": [
    "T1005",
    "T1007",
    "T1012",
    "T1016",
    "T1016.001",
    "T1018",
    "T1021.002",
    "T1025",
    "T1027.005",
    "T1027.010",
    "T1027.011",
    "T1036.005",
    "T1049",
    "T1055",
    "T1055.001",
    "T1057",
    "T1059.001",
    "T1059.003",
    "T1059.005",
    "T1059.006",
    "T1059.007",
    "T1068",
    "T1069.001",
    "T1069.002",
    "T1071.001",
    "T1071.003",
    "T1078.003",
    "T1082",
    "T1083",
    "T1087.001",
    "T1087.002",
    "T1090",
    "T1090.001",
    "T1102",
    "T1102.002",
    "T1105",
    "T1106",
    "T1110",
    "T1112",
    "T1120",
    "T1124",
    "T1134.002",
    "T1140",
    "T1189",
    "T1201",
    "T1204.001",
    "T1213.006",
    "T1518.001",
    "T1546.003",
    "T1546.013",
    "T1547.001",
    "T1547.004",
    "T1553.006",
    "T1555.004",
    "T1560.001",
    "T1564.012",
    "T1566.002",
    "T1567.002",
    "T1570",
    "T1583.006",
    "T1584.003",
    "T1584.004",
    "T1584.006",
    "T1587.001",
    "T1588.001",
    "T1588.002",
    "T1615",
    "T1685"
   ],
   "malware": [],
   "attack_software": [
    {
     "id": "S0099",
     "url": "https://attack.mitre.org/software/S0099/",
     "name": "Arp",
     "type": "tool",
     "aliases": [
      "arp.exe"
     ]
    },
    {
     "id": "S0335",
     "url": "https://attack.mitre.org/software/S0335/",
     "name": "Carbon",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0160",
     "url": "https://attack.mitre.org/software/S0160/",
     "name": "certutil",
     "type": "tool",
     "aliases": [
      "certutil.exe"
     ]
    },
    {
     "id": "S0126",
     "url": "https://attack.mitre.org/software/S0126/",
     "name": "ComRAT",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0538",
     "url": "https://attack.mitre.org/software/S0538/",
     "name": "Crutch",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0363",
     "url": "https://attack.mitre.org/software/S0363/",
     "name": "Empire",
     "type": "tool",
     "aliases": [
      "EmPyre",
      "PowerShell Empire"
     ]
    },
    {
     "id": "S0091",
     "url": "https://attack.mitre.org/software/S0091/",
     "name": "Epic",
     "type": "malware",
     "aliases": [
      "Tavdig",
      "Wipbot",
      "WorldCupSec",
      "TadjMakhal"
     ]
    },
    {
     "id": "S0168",
     "url": "https://attack.mitre.org/software/S0168/",
     "name": "Gazer",
     "type": "malware",
     "aliases": [
      "WhiteBear"
     ]
    },
    {
     "id": "S0537",
     "url": "https://attack.mitre.org/software/S0537/",
     "name": "HyperStack",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0581",
     "url": "https://attack.mitre.org/software/S0581/",
     "name": "IronNetInjector",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0265",
     "url": "https://attack.mitre.org/software/S0265/",
     "name": "Kazuar",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S1075",
     "url": "https://attack.mitre.org/software/S1075/",
     "name": "KOPILUWAK",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0395",
     "url": "https://attack.mitre.org/software/S0395/",
     "name": "LightNeuron",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S1143",
     "url": "https://attack.mitre.org/software/S1143/",
     "name": "LunarLoader",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S1142",
     "url": "https://attack.mitre.org/software/S1142/",
     "name": "LunarMail",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S1141",
     "url": "https://attack.mitre.org/software/S1141/",
     "name": "LunarWeb",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0002",
     "url": "https://attack.mitre.org/software/S0002/",
     "name": "Mimikatz",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0256",
     "url": "https://attack.mitre.org/software/S0256/",
     "name": "Mosquito",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0590",
     "url": "https://attack.mitre.org/software/S0590/",
     "name": "NBTscan",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0102",
     "url": "https://attack.mitre.org/software/S0102/",
     "name": "nbtstat",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0039",
     "url": "https://attack.mitre.org/software/S0039/",
     "name": "Net",
     "type": "tool",
     "aliases": [
      "net.exe"
     ]
    },
    {
     "id": "S0104",
     "url": "https://attack.mitre.org/software/S0104/",
     "name": "netstat",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0587",
     "url": "https://attack.mitre.org/software/S0587/",
     "name": "Penquin",
     "type": "malware",
     "aliases": [
      "Penquin 2.0",
      "Penquin_x64"
     ]
    },
    {
     "id": "S0393",
     "url": "https://attack.mitre.org/software/S0393/",
     "name": "PowerStallion",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0029",
     "url": "https://attack.mitre.org/software/S0029/",
     "name": "PsExec",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0075",
     "url": "https://attack.mitre.org/software/S0075/",
     "name": "Reg",
     "type": "tool",
     "aliases": [
      "reg.exe"
     ]
    },
    {
     "id": "S0096",
     "url": "https://attack.mitre.org/software/S0096/",
     "name": "Systeminfo",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0057",
     "url": "https://attack.mitre.org/software/S0057/",
     "name": "Tasklist",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0668",
     "url": "https://attack.mitre.org/software/S0668/",
     "name": "TinyTurla",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0022",
     "url": "https://attack.mitre.org/software/S0022/",
     "name": "Uroburos",
     "type": "malware",
     "aliases": [
      "Snake"
     ]
    }
   ],
   "attack_url": "https://attack.mitre.org/groups/G0010/",
   "observed_techniques": [
    "T1003.004",
    "T1005",
    "T1014",
    "T1018",
    "T1027.002",
    "T1027.009",
    "T1027.013",
    "T1036.005",
    "T1039",
    "T1041",
    "T1047",
    "T1055.001",
    "T1057",
    "T1069.002",
    "T1070.004",
    "T1071.001",
    "T1074.001",
    "T1078.002",
    "T1078.003",
    "T1083",
    "T1087.002",
    "T1090.003",
    "T1106",
    "T1114.002",
    "T1119",
    "T1132.001",
    "T1135",
    "T1140",
    "T1560.002",
    "T1573.001",
    "T1573.002",
    "T1574.001",
    "T1587.001",
    "T1620"
   ]
  },
  {
   "id": "gamaredon",
   "name": "Gamaredon",
   "unit": "FSB directorate for Crimea and Sevastopol",
   "attribution_confidence": "moderate",
   "attribution_basis": "Ukraine's SBU publicly identified FSB officers in Crimea (Nov 2021); widely corroborated by vendors but primarily single-government attribution.\n",
   "attack_id": "G0047",
   "extra_aliases": [],
   "strategic_purpose": "High-tempo, low-sophistication espionage against Ukrainian government, military, and law enforcement. Volume over stealth -- supports tactical and operational intelligence needs of the war.\n",
   "priority_targets": [
    "UA"
   ],
   "priority_sectors": [
    "government",
    "military",
    "law-enforcement"
   ],
   "org_id": "fsb",
   "service": "FSB",
   "type": "state",
   "aliases": [
    "Gamaredon Group",
    "IRON TILDEN",
    "Primitive Bear",
    "ACTINIUM",
    "Armageddon",
    "Shuckworm",
    "DEV-0157",
    "Aqua Blizzard",
    "NastyShrew"
   ],
   "attack_techniques": [
    "T1001",
    "T1005",
    "T1012",
    "T1016.001",
    "T1020",
    "T1021.005",
    "T1025",
    "T1027",
    "T1027.004",
    "T1027.010",
    "T1027.012",
    "T1027.015",
    "T1027.016",
    "T1033",
    "T1036.005",
    "T1039",
    "T1041",
    "T1047",
    "T1053.005",
    "T1055",
    "T1057",
    "T1059.001",
    "T1059.003",
    "T1059.005",
    "T1070.004",
    "T1071.001",
    "T1080",
    "T1082",
    "T1083",
    "T1090",
    "T1090.003",
    "T1091",
    "T1095",
    "T1102",
    "T1102.002",
    "T1102.003",
    "T1105",
    "T1106",
    "T1112",
    "T1113",
    "T1119",
    "T1120",
    "T1137",
    "T1140",
    "T1204.001",
    "T1204.002",
    "T1218.005",
    "T1218.011",
    "T1221",
    "T1480",
    "T1491.001",
    "T1497.001",
    "T1518.001",
    "T1534",
    "T1547.001",
    "T1559.001",
    "T1561.001",
    "T1564.003",
    "T1566.001",
    "T1568",
    "T1568.001",
    "T1571",
    "T1583.001",
    "T1583.003",
    "T1583.006",
    "T1587.003",
    "T1588.002",
    "T1608.001",
    "T1620",
    "T1685"
   ],
   "malware": [],
   "attack_software": [
    {
     "id": "S0097",
     "url": "https://attack.mitre.org/software/S0097/",
     "name": "Ping",
     "type": "tool",
     "aliases": []
    },
    {
     "id": "S0685",
     "url": "https://attack.mitre.org/software/S0685/",
     "name": "PowerPunch",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0147",
     "url": "https://attack.mitre.org/software/S0147/",
     "name": "Pteranodon",
     "type": "malware",
     "aliases": [
      "Pterodo"
     ]
    },
    {
     "id": "S0686",
     "url": "https://attack.mitre.org/software/S0686/",
     "name": "QuietSieve",
     "type": "malware",
     "aliases": []
    },
    {
     "id": "S0075",
     "url": "https://attack.mitre.org/software/S0075/",
     "name": "Reg",
     "type": "tool",
     "aliases": [
      "reg.exe"
     ]
    },
    {
     "id": "S0332",
     "url": "https://attack.mitre.org/software/S0332/",
     "name": "Remcos",
     "type": "tool",
     "aliases": []
    }
   ],
   "attack_url": "https://attack.mitre.org/groups/G0047/",
   "observed_techniques": []
  },
  {
   "id": "star_blizzard",
   "name": "Star Blizzard",
   "unit": "FSB Center 18",
   "attribution_confidence": "high",
   "attribution_basis": "UK NCSC and Foreign Office attribution to FSB Centre 18 (Dec 2023); US DOJ charges and sanctions issued at the same time.\n",
   "attack_id": "G1033",
   "extra_aliases": [],
   "strategic_purpose": "Credential phishing against politicians, journalists, academics, and NGO staff, with stolen material sometimes leaked to shape political debate in the UK and US.\n",
   "priority_targets": [
    "GB",
    "US",
    "UA"
   ],
   "priority_sectors": [
    "political",
    "think-tank",
    "academia",
    "ngo",
    "defense"
   ],
   "org_id": "fsb",
   "service": "FSB",
   "type": "state",
   "aliases": [
    "Star Blizzard",
    "SEABORGIUM",
    "Callisto Group",
    "TA446",
    "COLDRIVER"
   ],
   "attack_techniques": [
    "T1059.007",
    "T1078",
    "T1114.002",
    "T1114.003",
    "T1204.002",
    "T1539",
    "T1550.004",
    "T1566.001",
    "T1583",
    "T1583.001",
    "T1585.001",
    "T1585.002",
    "T1586.002",
    "T1588.002",
    "T1589",
    "T1593",
    "T1598.002",
    "T1598.003",
    "T1608.001",
    "T1684.001"
   ],
   "malware": [],
   "attack_software": [
    {
     "id": "S1140",
     "url": "https://attack.mitre.org/software/S1140/",
     "name": "Spica",
     "type": "malware",
     "aliases": []
    }
   ],
   "attack_url": "https://attack.mitre.org/groups/G1033/",
   "observed_techniques": [
    "T1078.004",
    "T1082",
    "T1083",
    "T1087.004",
    "T1098.005",
    "T1114.002",
    "T1119",
    "T1528",
    "T1530",
    "T1552.001",
    "T1566.002",
    "T1567.002",
    "T1585.002",
    "T1621"
   ]
  },
  {
   "id": "noname05716",
   "name": "NoName057(16)",
   "unit": null,
   "attribution_confidence": "moderate",
   "attribution_basis": "Self-declared pro-Russian group. Europol-coordinated Operation Eastwood (July 2025) disrupted infrastructure and issued arrest warrants; links to Russian state organizations reported by investigators.\n",
   "attack_id": null,
   "extra_aliases": [
    "NoName",
    "DDoSia project"
   ],
   "strategic_purpose": "Volunteer-powered DDoS (via the DDoSia tool) against government, transport, and banking websites in states that support Ukraine. Low technical impact; high signaling and propaganda value, often timed to elections, aid announcements, and summits.\n",
   "priority_targets": [
    "UA",
    "PL",
    "CZ",
    "LT",
    "DE",
    "IT",
    "NL",
    "DK"
   ],
   "priority_sectors": [
    "government",
    "transportation",
    "financial",
    "media"
   ],
   "org_id": "hacktivist",
   "service": "Hacktivist",
   "type": "hacktivist",
   "aliases": [
    "NoName",
    "DDoSia project"
   ],
   "attack_techniques": [],
   "malware": [],
   "attack_software": [],
   "attack_url": null,
   "observed_techniques": [
    "T1498"
   ]
  },
  {
   "id": "carr",
   "name": "Cyber Army of Russia Reborn",
   "unit": null,
   "attribution_confidence": "moderate",
   "attribution_basis": "Mandiant (April 2024) assessed the persona's Telegram channels were created or used by Sandworm; US Treasury sanctioned two members (July 2024).\n",
   "attack_id": null,
   "extra_aliases": [
    "CARR",
    "CyberArmyofRussia_Reborn"
   ],
   "strategic_purpose": "Claims manipulation of operational technology (water, energy) in the US and Europe. Illustrates the GRU-hacktivist overlap: a \"grassroots\" persona that provides deniability and amplification.\n",
   "priority_targets": [
    "US",
    "PL",
    "FR",
    "UA"
   ],
   "priority_sectors": [
    "water",
    "energy",
    "critical-infrastructure"
   ],
   "org_id": "hacktivist",
   "service": "Hacktivist",
   "type": "hacktivist",
   "aliases": [
    "CARR",
    "CyberArmyofRussia_Reborn"
   ],
   "attack_techniques": [],
   "malware": [],
   "attack_software": [],
   "attack_url": null,
   "observed_techniques": [
    "T1078",
    "T1133"
   ]
  },
  {
   "id": "killnet",
   "name": "KillNet",
   "unit": null,
   "attribution_confidence": "low",
   "attribution_basis": "Self-declared pro-Russian collective (2022). Ties to the Russian state are asserted by some researchers but not formally attributed by governments.\n",
   "attack_id": null,
   "extra_aliases": [
    "Killnet"
   ],
   "strategic_purpose": "Publicity-driven DDoS campaigns in 2022-2023 against governments, airports, and hospitals in NATO states. Influence and intimidation value exceeded technical impact; the brand fragmented and declined after 2023.\n",
   "priority_targets": [
    "US",
    "LT",
    "IT",
    "DE",
    "RO"
   ],
   "priority_sectors": [
    "government",
    "healthcare",
    "transportation"
   ],
   "org_id": "hacktivist",
   "service": "Hacktivist",
   "type": "hacktivist",
   "aliases": [
    "Killnet"
   ],
   "attack_techniques": [],
   "malware": [],
   "attack_software": [],
   "attack_url": null,
   "observed_techniques": []
  }
 ],
 "cyber": [
  {
   "id": "cyb-2015-ua-grid",
   "date": "2015-12-23",
   "date_type": "occurred",
   "title": "2015 Ukraine Electric Power Attack",
   "actor": "sandworm",
   "attribution_confidence": "high",
   "event_type": "destructive",
   "target_countries": [
    "UA"
   ],
   "target_sectors": [
    "energy"
   ],
   "techniques": [
    "T1566.001",
    "T1078",
    "T1021",
    "T1485",
    "T1561.002"
   ],
   "source": {
    "name": "CISA ICS Alert IR-ALERT-H-16-056-01",
    "url": "https://www.cisa.gov/news-events/ics-alerts/ir-alert-h-16-056-01",
    "reliability": "A",
    "credibility": 1
   },
   "analyst_note": "The first known attack targeting OT systems resulting in disruption to civilian services.  Sandworm operatives utilized spear-phishing techniques to deliver BlackEnergy malware  to gain initial access months before the attack. Sandworm then leveraged stolen credentials  and remote access tools to take control of operator workstations and remotely disconnect substations. The attack cut power for about 225,000 customers across three distribution companies (Prykarpattyaoblenergo,  Chernivtsioblenergo, and Kyivoblenergo).\n",
   "verified": true,
   "service": "GRU",
   "actor_name": "Sandworm",
   "technique_names": {
    "T1566.001": "Spearphishing Attachment",
    "T1078": "Valid Accounts",
    "T1021": "Remote Services",
    "T1485": "Data Destruction",
    "T1561.002": "Disk Structure Wipe"
   },
   "lags": []
  },
  {
   "id": "cyb-2016-dnc",
   "date": "2016-06-14",
   "date_type": "disclosed",
   "title": "Democratic National Committee Breach",
   "actor": "apt28",
   "attribution_confidence": "high",
   "event_type": "hack-and-leak",
   "target_countries": [
    "US"
   ],
   "target_sectors": [
    "political"
   ],
   "techniques": [
    "T1566.002",
    "T1078",
    "T1560"
   ],
   "source": {
    "name": "US DOJ indictment of 12 GRU officers (July 2018)",
    "url": "https://www.justice.gov/opa/pr/grand-jury-indicts-12-russian-intelligence-officers-hacking-offenses-related-2016-election",
    "reliability": "A",
    "credibility": 1
   },
   "analyst_note": "APT28 operators gained access to DNC, DCCC, and other Democrat systems associated with Hillary Clinton's presidential campiagn,  stole sensitive documents, and leaked the files via DCLeaks, Guccifer 2.0, and WikiLeaks ahead of the election. This activity  almost certainly aimed to influence the outcome of the 2016 US Presidential Election.\n",
   "verified": true,
   "service": "GRU",
   "actor_name": "APT28",
   "technique_names": {
    "T1566.002": "Spearphishing Link",
    "T1078": "Valid Accounts",
    "T1560": "Archive Collected Data"
   },
   "lags": []
  },
  {
   "id": "cyb-2016-industroyer",
   "date": "2016-12-17",
   "date_type": "occurred",
   "title": "Industroyer",
   "actor": "sandworm",
   "attribution_confidence": "high",
   "event_type": "destructive",
   "target_countries": [
    "UA"
   ],
   "target_sectors": [
    "energy"
   ],
   "techniques": [
    "T1485",
    "T1543.003"
   ],
   "source": {
    "name": "ESET WeLiveSecurity",
    "url": "https://attack.mitre.org/software/S0604/",
    "reliability": "A",
    "credibility": 1
   },
   "analyst_note": "Sandworm deployed custom-built Industroyer malware to disrupt Kyiv's electric grid. The attack briefly  cut power to roughly one-fifth of Kyiv for about an hour, and was widely considered as much a capability demonstration  as a disruption. Industroyer (also known as CrashOverride) was the first known malware purpose-built to target  and impact electric grid operations. \n",
   "verified": true,
   "service": "GRU",
   "actor_name": "Sandworm",
   "technique_names": {
    "T1485": "Data Destruction",
    "T1543.003": "Windows Service"
   },
   "lags": []
  },
  {
   "id": "cyb-2017-notpetya",
   "date": "2017-06-27",
   "date_type": "occurred",
   "title": "NotPetya",
   "actor": "sandworm",
   "attribution_confidence": "high",
   "event_type": "destructive",
   "target_countries": [
    "UA",
    "US",
    "DK",
    "GB",
    "DE",
    "FR"
   ],
   "target_sectors": [
    "financial",
    "logistics",
    "government",
    "energy"
   ],
   "techniques": [
    "T1195.002",
    "T1210",
    "T1003.001",
    "T1486",
    "T1490"
   ],
   "source": {
    "name": "US DOJ indictment of six GRU Unit 74455 officers (Oct 2020)",
    "url": "https://www.justice.gov/opa/pr/six-russian-gru-officers-charged-connection-worldwide-deployment-destructive-malware-and",
    "reliability": "A",
    "credibility": 1
   },
   "analyst_note": "NotPetya remains the most disruptive and costly cyber attack in history, costing an estimated USD 10 billion in global damages. Sandworm distrubted a highly destructive wiper malware dubbed NotPetya, via a backdoor in  the update servers of M.E.Doc, a widely used Ukrainian tax and accounting software. NotPetya used worm-like  capabilities that enabled the malware to rapidly self-propogate across Windows networks, snarling major corporations  around the globe, and famously crippling shipping giant Maersk. \n",
   "verified": true,
   "service": "GRU",
   "actor_name": "Sandworm",
   "technique_names": {
    "T1195.002": "Compromise Software Supply Chain",
    "T1210": "Exploitation of Remote Services",
    "T1003.001": "LSASS Memory",
    "T1486": "Data Encrypted for Impact",
    "T1490": "Inhibit System Recovery"
   },
   "lags": []
  },
  {
   "id": "cyb-2018-olympic-destroyer",
   "date": "2018-02-09",
   "date_type": "occurred",
   "title": "Olympic Destroyer",
   "actor": "sandworm",
   "attribution_confidence": "high",
   "event_type": "destructive",
   "target_countries": [
    "KR"
   ],
   "target_sectors": [
    "sport",
    "government"
   ],
   "techniques": [
    "T1485",
    "T1490",
    "T1036"
   ],
   "source": {
    "name": "US DOJ indictment of six GRU Unit 74455 officers (Oct 2020)",
    "url": "https://www.justice.gov/opa/pr/six-russian-gru-officers-charged-connection-worldwide-deployment-destructive-malware-and",
    "reliability": "A",
    "credibility": 1
   },
   "analyst_note": "Sandworm deployed Olympic Destroyer wiper malware to compromise thousands of devices supporting the PyeongChang Olympic Games. The attack  disrupted stadium Wi-Fi, ticketing gates, broadcasts, and the official Olympics app. The malware code included false flag indicators designed  to confuse investigators by suggesting North Korean involvement.\n",
   "verified": true,
   "service": "GRU",
   "actor_name": "Sandworm",
   "technique_names": {
    "T1485": "Data Destruction",
    "T1490": "Inhibit System Recovery",
    "T1036": "Masquerading"
   },
   "lags": []
  },
  {
   "id": "cyb-2018-opcw",
   "date": "2018-04-13",
   "date_type": "occurred",
   "title": "GRU close-access Wi-Fi operation against OPCW, The Hague",
   "actor": "apt28",
   "attribution_confidence": "high",
   "event_type": "espionage",
   "target_countries": [
    "NL"
   ],
   "target_sectors": [
    "international-org"
   ],
   "techniques": [
    "T1669"
   ],
   "source": {
    "name": "US DOJ charges against GRU officers (Oct 2018)",
    "url": "https://www.justice.gov/opa/pr/us-charges-russian-gru-officers-international-hacking-and-related-influence-and",
    "reliability": "A",
    "credibility": 1
   },
   "analyst_note": "Dutch MIVD disrupted a Unit 26165 team parked outside the OPCW while it was investigating the Skripal poisoning. Shows cyber operations directly serving a political crisis.\n",
   "verified": false,
   "service": "GRU",
   "actor_name": "APT28",
   "technique_names": {
    "T1669": "Wi-Fi Networks"
   },
   "lags": []
  },
  {
   "id": "cyb-2019-georgia",
   "date": "2019-10-28",
   "date_type": "occurred",
   "title": "Mass defacement of Georgian websites and TV disruption",
   "actor": "sandworm",
   "attribution_confidence": "high",
   "event_type": "disruptive",
   "target_countries": [
    "GE"
   ],
   "target_sectors": [
    "government",
    "media"
   ],
   "techniques": [
    "T1491.002"
   ],
   "source": {
    "name": "UK Government attribution (Feb 2020)",
    "url": "https://www.gov.uk/government/news/uk-condemns-russias-gru-over-georgia-cyber-attacks",
    "reliability": "A",
    "credibility": 1
   },
   "analyst_note": "Thousands of websites defaced, including the presidency's and courts'. The UK's NCSC judged the GRU \"almost certainly\" responsible; the UK, US and Georgia attributed it publicly in February 2020.\n",
   "verified": false,
   "service": "GRU",
   "actor_name": "Sandworm",
   "technique_names": {
    "T1491.002": "External Defacement"
   },
   "lags": []
  },
  {
   "id": "cyb-2020-solarwinds",
   "date": "2020-12-13",
   "date_type": "disclosed",
   "title": "SolarWinds",
   "actor": "apt29",
   "attribution_confidence": "high",
   "event_type": "espionage",
   "target_countries": [
    "US",
    "GB",
    "BE"
   ],
   "target_sectors": [
    "government",
    "technology"
   ],
   "techniques": [
    "T1195.002",
    "T1606.002",
    "T1078.004"
   ],
   "source": {
    "name": "CISA Emergency Directive 21-01",
    "url": "https://www.cisa.gov/news-events/directives/ed-21-01-mitigate-solarwinds-orion-code-compromise",
    "reliability": "A",
    "credibility": 1
   },
   "analyst_note": "APT29 injected backdoor malware, dubbed Sunburst, into routine updates for SolarWinds Orion IT monitoring software around March 2020.  Roughly 18,000 customers received the trojanized update, though APT29 strategically chose several targets for follow-on intrusions,  including several US government agencies. \n",
   "verified": true,
   "service": "SVR",
   "actor_name": "APT29",
   "technique_names": {
    "T1195.002": "Compromise Software Supply Chain",
    "T1606.002": "SAML Tokens",
    "T1078.004": "Cloud Accounts"
   },
   "lags": []
  },
  {
   "id": "cyb-2022-whispergate",
   "date": "2022-01-13",
   "date_type": "occurred",
   "title": "WhisperGate wiper and defacements hit Ukrainian government",
   "actor": "ember_bear",
   "attribution_confidence": "high",
   "event_type": "destructive",
   "target_countries": [
    "UA"
   ],
   "target_sectors": [
    "government"
   ],
   "techniques": [
    "T1561.002",
    "T1485",
    "T1491.002"
   ],
   "source": {
    "name": "Microsoft Threat Intelligence",
    "url": "https://www.microsoft.com/en-us/security/blog/2022/01/15/destructive-malware-targeting-ukrainian-organizations/",
    "reliability": "B",
    "credibility": 2
   },
   "analyst_note": "Wiper disguised as ransomware, deployed alongside defacements of government websites. Later attributed to GRU Unit 29155 (CISA AA24-249A).\n",
   "verified": false,
   "service": "GRU",
   "actor_name": "Ember Bear",
   "technique_names": {
    "T1561.002": "Disk Structure Wipe",
    "T1485": "Data Destruction",
    "T1491.002": "External Defacement"
   },
   "lags": []
  },
  {
   "id": "cyb-2022-hermeticwiper",
   "date": "2022-02-23",
   "date_type": "occurred",
   "title": "HermeticWiper deployed hours before invasion",
   "actor": "sandworm",
   "attribution_confidence": "moderate",
   "event_type": "destructive",
   "target_countries": [
    "UA",
    "LV",
    "LT"
   ],
   "target_sectors": [
    "government",
    "financial"
   ],
   "techniques": [
    "T1561.002",
    "T1485"
   ],
   "source": {
    "name": "ESET WeLiveSecurity",
    "url": "https://www.welivesecurity.com/2022/02/24/hermeticwiper-new-data-wiping-malware-hits-ukraine/",
    "reliability": "B",
    "credibility": 2
   },
   "analyst_note": "ESET did not attribute it at the time. Microsoft tracked the related FoxBlade malware to IRIDIUM (Sandworm). That's why confidence here is moderate.\n",
   "verified": false,
   "service": "GRU",
   "actor_name": "Sandworm",
   "technique_names": {
    "T1561.002": "Disk Structure Wipe",
    "T1485": "Data Destruction"
   },
   "lags": []
  },
  {
   "id": "cyb-2022-viasat",
   "date": "2022-02-24",
   "date_type": "occurred",
   "title": "Viasat KA-SAT modems wiped (AcidRain)",
   "actor": "sandworm",
   "attribution_confidence": "low",
   "event_type": "destructive",
   "target_countries": [
    "UA",
    "DE",
    "FR",
    "PL"
   ],
   "target_sectors": [
    "telecoms",
    "military",
    "energy"
   ],
   "techniques": [
    "T1485",
    "T1495"
   ],
   "source": {
    "name": "UK Government attribution (May 2022)",
    "url": "https://www.gov.uk/government/news/russia-behind-cyber-attack-with-europe-wide-impact-an-hour-before-ukraine-invasion",
    "reliability": "A",
    "credibility": 2
   },
   "analyst_note": "Governments attributed the attack to Russia (the UK specifically to the GRU), but not publicly to a named unit. The link to Sandworm rests on vendor code-overlap analysis (SentinelOne: AcidRain resembles VPNFilter), hence low confidence. Knocked out about 5,800 German wind turbines' remote monitoring.\n",
   "verified": false,
   "service": "GRU",
   "actor_name": "Sandworm",
   "technique_names": {
    "T1485": "Data Destruction",
    "T1495": "Firmware Corruption"
   },
   "lags": []
  },
  {
   "id": "cyb-2022-industroyer2",
   "date": "2022-04-08",
   "date_type": "occurred",
   "title": "Industroyer2 attack on Ukrainian substations thwarted",
   "actor": "sandworm",
   "attribution_confidence": "high",
   "event_type": "destructive",
   "target_countries": [
    "UA"
   ],
   "target_sectors": [
    "energy"
   ],
   "techniques": [
    "T1485",
    "T1053.005"
   ],
   "source": {
    "name": "ESET WeLiveSecurity",
    "url": "https://www.welivesecurity.com/2022/04/12/industroyer2-industroyer-reloaded/",
    "reliability": "B",
    "credibility": 2
   },
   "analyst_note": "Scheduled for the evening of April 8. CERT-UA and ESET stopped it. Combined with CaddyWiper.\n",
   "verified": false,
   "service": "GRU",
   "actor_name": "Sandworm",
   "technique_names": {
    "T1485": "Data Destruction",
    "T1053.005": "Scheduled Task"
   },
   "lags": []
  },
  {
   "id": "cyb-2022-ot-outage",
   "date": "2022-10-10",
   "date_type": "occurred",
   "title": "Sandworm OT attack causes power outage, same day as missile strikes",
   "actor": "sandworm",
   "attribution_confidence": "high",
   "event_type": "destructive",
   "target_countries": [
    "UA"
   ],
   "target_sectors": [
    "energy"
   ],
   "techniques": [
    "T1059",
    "T1485"
   ],
   "source": {
    "name": "Mandiant / Google Cloud Threat Intelligence (Nov 2023)",
    "url": "https://cloud.google.com/blog/topics/threat-intelligence/sandworm-disrupts-power-ukraine-operational-technology",
    "reliability": "B",
    "credibility": 2
   },
   "analyst_note": "The breakers were tripped on Oct 10, the first day of mass missile strikes on Ukrainian energy, and a CaddyWiper attack followed on Oct 12. Mandiant says it can't prove the timing was deliberate, only that it was highly coincidental. A good case for careful estimative language: \"likely coordinated\" rather than \"coordinated.\" \n",
   "verified": false,
   "service": "GRU",
   "actor_name": "Sandworm",
   "technique_names": {
    "T1059": "Command and Scripting Interpreter",
    "T1485": "Data Destruction"
   },
   "lags": []
  },
  {
   "id": "cyb-2023-snake-medusa",
   "date": "2023-05-09",
   "date_type": "disclosed",
   "title": "FBI Operation MEDUSA disrupts Turla's Snake network",
   "actor": "turla",
   "attribution_confidence": "high",
   "event_type": "law-enforcement",
   "target_countries": [
    "US",
    "DE",
    "FR",
    "UA"
   ],
   "target_sectors": [
    "government",
    "diplomatic"
   ],
   "techniques": [
    "T1014",
    "T1090.003"
   ],
   "source": {
    "name": "US DOJ press release",
    "url": "https://www.justice.gov/opa/pr/justice-department-announces-court-authorized-disruption-snake-malware-network-controlled-russias",
    "reliability": "A",
    "credibility": 1
   },
   "analyst_note": "Snake had been in use for about 20 years. The disruption used a court-authorized tool, PERSEUS, to make the implants disable themselves.\n",
   "verified": false,
   "service": "FSB",
   "actor_name": "Turla",
   "technique_names": {
    "T1014": "Rootkit",
    "T1090.003": "Multi-hop Proxy"
   },
   "lags": []
  },
  {
   "id": "cyb-2023-star-blizzard-uk",
   "date": "2023-12-07",
   "date_type": "disclosed",
   "title": "UK exposes FSB Centre 18 campaign against politicians",
   "actor": "star_blizzard",
   "attribution_confidence": "high",
   "event_type": "hack-and-leak",
   "target_countries": [
    "GB"
   ],
   "target_sectors": [
    "political",
    "think-tank"
   ],
   "techniques": [
    "T1566.002",
    "T1585.002"
   ],
   "source": {
    "name": "UK NCSC",
    "url": "https://www.ncsc.gov.uk/news/uk-and-allies-expose-cyber-campaign-attempted-political-interference",
    "reliability": "A",
    "credibility": 1
   },
   "analyst_note": "NCSC assessed the group is \"almost certainly\" subordinate to FSB Centre 18. Activity included spear-phishing UK MPs since at least 2015 and the UK-US trade documents leaked before the 2019 general election. The UK sanctioned two members.\n",
   "verified": false,
   "service": "FSB",
   "actor_name": "Star Blizzard",
   "technique_names": {
    "T1566.002": "Spearphishing Link",
    "T1585.002": "Email Accounts"
   },
   "lags": []
  },
  {
   "id": "cyb-2023-kyivstar",
   "date": "2023-12-12",
   "date_type": "occurred",
   "title": "Kyivstar mobile network knocked offline",
   "actor": "sandworm",
   "attribution_confidence": "moderate",
   "event_type": "destructive",
   "target_countries": [
    "UA"
   ],
   "target_sectors": [
    "telecoms"
   ],
   "techniques": [
    "T1485"
   ],
   "source": {
    "name": "Reuters interview with SBU cyber chief (Jan 2024)",
    "url": "https://www.reuters.com/world/europe/russian-hackers-were-inside-ukraine-telecoms-giant-months-cyber-spy-chief-2024-01-04/",
    "reliability": "B",
    "credibility": 2
   },
   "analyst_note": "Ukraine's largest mobile operator, with about 24 million subscribers. The hacktivist persona Solntsepyok claimed it; the SBU says the attackers had been inside since at least May 2023 and is \"pretty sure\" it was Sandworm. Another example of a GRU unit operating behind a front.\n",
   "verified": false,
   "service": "GRU",
   "actor_name": "Sandworm",
   "technique_names": {
    "T1485": "Data Destruction"
   },
   "lags": []
  },
  {
   "id": "cyb-2024-texas-water",
   "date": "2024-01-18",
   "date_type": "occurred",
   "title": "CARR claims manipulation of Texas water utility controls",
   "actor": "carr",
   "attribution_confidence": "moderate",
   "event_type": "disruptive",
   "target_countries": [
    "US"
   ],
   "target_sectors": [
    "water"
   ],
   "techniques": [
    "T1133",
    "T1078"
   ],
   "source": {
    "name": "Mandiant APT44 report (April 2024)",
    "url": "https://cloud.google.com/blog/topics/threat-intelligence/apt44-unearthing-sandworm",
    "reliability": "B",
    "credibility": 3
   },
   "analyst_note": "A water tank overflowed in Muleshoe, TX. CARR posted videos of HMI interfaces. Mandiant judges APT44 can \"direct and influence\" CARR, but noted it couldn't confirm APT44 carried out these specific OT intrusions. That's why confidence here is moderate. Date is approximate (month).\n",
   "verified": false,
   "service": "Hacktivist",
   "actor_name": "Cyber Army of Russia Reborn",
   "technique_names": {
    "T1133": "External Remote Services",
    "T1078": "Valid Accounts"
   },
   "lags": []
  },
  {
   "id": "cyb-2024-midnight-blizzard-msft",
   "date": "2024-01-19",
   "date_type": "disclosed",
   "title": "Microsoft discloses APT29 access to corporate email",
   "actor": "apt29",
   "attribution_confidence": "high",
   "event_type": "espionage",
   "target_countries": [
    "US"
   ],
   "target_sectors": [
    "technology"
   ],
   "techniques": [
    "T1110.003",
    "T1078.004",
    "T1098.001"
   ],
   "source": {
    "name": "Microsoft Security Response Center",
    "url": "https://msrc.microsoft.com/blog/2024/01/microsoft-actions-following-attack-by-nation-state-actor-midnight-blizzard/",
    "reliability": "A",
    "credibility": 1
   },
   "analyst_note": "Password spraying against a legacy test tenant, then OAuth app abuse. Senior leadership mailboxes were accessed, apparently to learn what Microsoft knew about APT29.\n",
   "verified": false,
   "service": "SVR",
   "actor_name": "APT29",
   "technique_names": {
    "T1110.003": "Password Spraying",
    "T1078.004": "Cloud Accounts",
    "T1098.001": "Additional Cloud Credentials"
   },
   "lags": []
  },
  {
   "id": "cyb-2024-moobot",
   "date": "2024-02-15",
   "date_type": "disclosed",
   "title": "FBI disrupts APT28 router botnet (Operation Dying Ember)",
   "actor": "apt28",
   "attribution_confidence": "high",
   "event_type": "law-enforcement",
   "target_countries": [
    "US"
   ],
   "target_sectors": [
    "technology"
   ],
   "techniques": [
    "T1584.008",
    "T1090"
   ],
   "source": {
    "name": "US DOJ press release",
    "url": "https://www.justice.gov/opa/pr/justice-department-conducts-court-authorized-disruption-botnet-controlled-russian-federation",
    "reliability": "A",
    "credibility": 1
   },
   "analyst_note": "APT28 had taken over hundreds of Ubiquiti routers already compromised by criminal Moobot malware, a case of reusing criminal infrastructure.\n",
   "verified": false,
   "service": "GRU",
   "actor_name": "APT28",
   "technique_names": {
    "T1584.008": "Network Devices",
    "T1090": "Proxy"
   },
   "lags": []
  },
  {
   "id": "cyb-2024-gru29155-advisory",
   "date": "2024-09-05",
   "date_type": "disclosed",
   "title": "Joint advisory attributes WhisperGate and more to GRU Unit 29155",
   "actor": "ember_bear",
   "attribution_confidence": "high",
   "event_type": "advisory",
   "target_countries": [
    "UA",
    "US"
   ],
   "target_sectors": [
    "government",
    "critical-infrastructure"
   ],
   "techniques": [
    "T1595",
    "T1190",
    "T1491.002"
   ],
   "source": {
    "name": "CISA Advisory AA24-249A",
    "url": "https://www.cisa.gov/news-events/cybersecurity-advisories/aa24-249a",
    "reliability": "A",
    "credibility": 1
   },
   "analyst_note": "Formally links the cyber unit to Unit 29155, known for sabotage and assassinations. Notes scanning of NATO member infrastructure.\n",
   "verified": false,
   "service": "GRU",
   "actor_name": "Ember Bear",
   "technique_names": {
    "T1595": "Active Scanning",
    "T1190": "Exploit Public-Facing Application",
    "T1491.002": "External Defacement"
   },
   "lags": []
  },
  {
   "id": "cyb-2025-apt28-logistics",
   "date": "2025-05-21",
   "date_type": "disclosed",
   "title": "Advisory on APT28 targeting of Western logistics supporting Ukraine",
   "actor": "apt28",
   "attribution_confidence": "high",
   "event_type": "advisory",
   "target_countries": [
    "US",
    "DE",
    "PL",
    "FR",
    "NL",
    "CZ"
   ],
   "target_sectors": [
    "logistics",
    "transportation",
    "technology"
   ],
   "techniques": [
    "T1110.003",
    "T1566",
    "T1190"
   ],
   "source": {
    "name": "CISA Advisory AA25-141A",
    "url": "https://www.cisa.gov/news-events/cybersecurity-advisories/aa25-141a",
    "reliability": "A",
    "credibility": 1
   },
   "analyst_note": "Includes targeting of IP cameras near border crossings and rail hubs to watch aid shipments, cyber espionage directly supporting military logistics intelligence.\n",
   "verified": false,
   "service": "GRU",
   "actor_name": "APT28",
   "technique_names": {
    "T1110.003": "Password Spraying",
    "T1566": "Phishing",
    "T1190": "Exploit Public-Facing Application"
   },
   "lags": []
  },
  {
   "id": "cyb-2025-eastwood",
   "date": "2025-07-14",
   "date_type": "occurred",
   "title": "Europol Operation Eastwood disrupts NoName057(16)",
   "actor": "noname05716",
   "attribution_confidence": "high",
   "event_type": "law-enforcement",
   "target_countries": [
    "DE",
    "NL",
    "CZ",
    "FR",
    "SE"
   ],
   "target_sectors": [
    "government"
   ],
   "techniques": [
    "T1498"
   ],
   "source": {
    "name": "Eurojust press release",
    "url": "https://www.eurojust.europa.eu/news/hacktivist-group-responsible-cyberattacks-critical-infrastructure-europe-taken-down",
    "reliability": "A",
    "credibility": 1
   },
   "analyst_note": "Operation ran July 14-17: over 100 servers disrupted, 2 arrests, and German arrest warrants for 6 people in Russia. Weeks earlier, Dutch authorities had tied the group to DDoS attacks on municipalities around the NATO summit. Watch for rebranding and recovery.\n",
   "verified": false,
   "service": "Hacktivist",
   "actor_name": "NoName057(16)",
   "technique_names": {
    "T1498": "Network Denial of Service"
   },
   "lags": []
  },
  {
   "id": "cyb-2025-turla-targets-kazakh",
   "date": "2025-11-10",
   "date_type": "occurred",
   "title": "Turla Targets Kazakh Government Entity With Cereal Malware",
   "actor": "turla",
   "attribution_confidence": "high",
   "event_type": "advisory",
   "target_countries": [
    "KZ"
   ],
   "target_sectors": [
    "government"
   ],
   "techniques": [
    "T1587.001",
    "T1106",
    "T1047",
    "T1574.001",
    "T1055.001",
    "T1620",
    "T1027.002",
    "T1027.009",
    "T1027.013",
    "T1140",
    "T1070.004",
    "T1078.002",
    "T1078.003",
    "T1036.005",
    "T1003.004",
    "T1018",
    "T1083",
    "T1135",
    "T1087.002",
    "T1069.002",
    "T1057",
    "T1114.002",
    "T1119",
    "T1560.002",
    "T1005",
    "T1039",
    "T1074.001",
    "T1071.001",
    "T1573.001",
    "T1573.001",
    "T1573.002",
    "T1132.001",
    "T1041"
   ],
   "source": {
    "name": "ESET WeLiveSecurity",
    "url": "https://www.welivesecurity.com/en/eset-research/exchange-for-breakfast-turlas-cereal-tricks-are-not-for-kids/",
    "reliability": "A",
    "credibility": 1
   },
   "analyst_note": "Turla operatives deployed Cereal malware at a Kazakh government organization to exfiltrate emails that offered strategic intelligence. Cereal is a modular toolset designed to run on compromised Microsoft Exchange servers and forward copies of relevant emails to Turla operatives.",
   "verified": true,
   "service": "FSB",
   "actor_name": "Turla",
   "technique_names": {
    "T1587.001": "Malware",
    "T1106": "Native API",
    "T1047": "Windows Management Instrumentation",
    "T1574.001": "DLL",
    "T1055.001": "Dynamic-link Library Injection",
    "T1620": "Reflective Code Loading",
    "T1027.002": "Software Packing",
    "T1027.009": "Embedded Payloads",
    "T1027.013": "Encrypted/Encoded File",
    "T1140": "Deobfuscate/Decode Files or Information",
    "T1070.004": "File Deletion",
    "T1078.002": "Domain Accounts",
    "T1078.003": "Local Accounts",
    "T1036.005": "Match Legitimate Resource Name or Location",
    "T1003.004": "LSA Secrets",
    "T1018": "Remote System Discovery",
    "T1083": "File and Directory Discovery",
    "T1135": "Network Share Discovery",
    "T1087.002": "Domain Account",
    "T1069.002": "Domain Groups",
    "T1057": "Process Discovery",
    "T1114.002": "Remote Email Collection",
    "T1119": "Automated Collection",
    "T1560.002": "Archive via Library",
    "T1005": "Data from Local System",
    "T1039": "Data from Network Shared Drive",
    "T1074.001": "Local Data Staging",
    "T1071.001": "Web Protocols",
    "T1573.001": "Symmetric Cryptography",
    "T1573.002": "Asymmetric Cryptography",
    "T1132.001": "Standard Encoding",
    "T1041": "Exfiltration Over C2 Channel"
   },
   "lags": []
  },
  {
   "id": "cyb-2025-turla-targets-romanian",
   "date": "2025-11-10",
   "date_type": "occurred",
   "title": "Turla Targets Romanian Government Entity With Cereal Malware",
   "actor": "turla",
   "attribution_confidence": "high",
   "event_type": "advisory",
   "target_countries": [
    "RO"
   ],
   "target_sectors": [
    "government"
   ],
   "techniques": [
    "T1587.001",
    "T1106",
    "T1047",
    "T1574.001",
    "T1055.001",
    "T1620",
    "T1027.002",
    "T1027.009",
    "T1027.013",
    "T1140",
    "T1070.004",
    "T1078.002",
    "T1078.003",
    "T1036.005",
    "T1003.004",
    "T1018",
    "T1083",
    "T1135",
    "T1087.002",
    "T1069.002",
    "T1057",
    "T1114.002",
    "T1119",
    "T1560.002",
    "T1005",
    "T1039",
    "T1074.001",
    "T1071.001",
    "T1573.001",
    "T1573.001",
    "T1573.002",
    "T1132.001",
    "T1041"
   ],
   "source": {
    "name": "ESET WeLiveSecurity",
    "url": "https://www.welivesecurity.com/en/eset-research/exchange-for-breakfast-turlas-cereal-tricks-are-not-for-kids/",
    "reliability": "A",
    "credibility": 1
   },
   "analyst_note": "Turla operatives deployed Cereal malware at a Romanian government organization to exfiltrate emails that offered strategic intelligence. Cereal is a modular toolset designed to run on compromised Microsoft Exchange servers and forward copies of relevant emails to Turla operatives.",
   "verified": true,
   "service": "FSB",
   "actor_name": "Turla",
   "technique_names": {
    "T1587.001": "Malware",
    "T1106": "Native API",
    "T1047": "Windows Management Instrumentation",
    "T1574.001": "DLL",
    "T1055.001": "Dynamic-link Library Injection",
    "T1620": "Reflective Code Loading",
    "T1027.002": "Software Packing",
    "T1027.009": "Embedded Payloads",
    "T1027.013": "Encrypted/Encoded File",
    "T1140": "Deobfuscate/Decode Files or Information",
    "T1070.004": "File Deletion",
    "T1078.002": "Domain Accounts",
    "T1078.003": "Local Accounts",
    "T1036.005": "Match Legitimate Resource Name or Location",
    "T1003.004": "LSA Secrets",
    "T1018": "Remote System Discovery",
    "T1083": "File and Directory Discovery",
    "T1135": "Network Share Discovery",
    "T1087.002": "Domain Account",
    "T1069.002": "Domain Groups",
    "T1057": "Process Discovery",
    "T1114.002": "Remote Email Collection",
    "T1119": "Automated Collection",
    "T1560.002": "Archive via Library",
    "T1005": "Data from Local System",
    "T1039": "Data from Network Shared Drive",
    "T1074.001": "Local Data Staging",
    "T1071.001": "Web Protocols",
    "T1573.001": "Symmetric Cryptography",
    "T1573.002": "Asymmetric Cryptography",
    "T1132.001": "Standard Encoding",
    "T1041": "Exfiltration Over C2 Channel"
   },
   "lags": []
  },
  {
   "id": "cyb-2026-advisory-cold-relic",
   "date": "2026-11-17",
   "date_type": "disclosed",
   "title": "Advisory: COLD RELIC Impersonation and Subsequent Compromise",
   "actor": "star_blizzard",
   "attribution_confidence": "high",
   "event_type": "advisory",
   "target_countries": [
    null
   ],
   "target_sectors": [
    "government",
    "ngo"
   ],
   "techniques": [
    "T1078.004",
    "T1082",
    "T1083",
    "T1087.004",
    "T1098.005",
    "T1114.002",
    "T1119",
    "T1528",
    "T1530",
    "T1552.001",
    "T1567.002",
    "T1621"
   ],
   "source": {
    "name": "Google Threat Intelligence",
    "url": "https://cloud.google.com/blog/topics/threat-intelligence/cold-relic-a-case-study-in-impersonation-and-compromise/",
    "reliability": "A",
    "credibility": 1
   },
   "analyst_note": "Google Threat Intelligence advisory detailing an attack chain attributed to Star Blizzard that targets individuals who possess information or data of strategic importance to Russia. The attack chain begins with sophisticated social engineering and spear-phishing techniques that direct victims to malicious domains. These domains enable Star Blizzard to steal credentials and authentication tokens utilized to gain initial access. Once inside the target system, Star Blizzard conducts aggressive data collection and exfiltration activities.",
   "verified": true,
   "service": "FSB",
   "actor_name": "Star Blizzard",
   "technique_names": {
    "T1078.004": "Cloud Accounts",
    "T1082": "System Information Discovery",
    "T1083": "File and Directory Discovery",
    "T1087.004": "Cloud Account",
    "T1098.005": "Device Registration",
    "T1114.002": "Remote Email Collection",
    "T1119": "Automated Collection",
    "T1528": "Steal Application Access Token",
    "T1530": "Data from Cloud Storage",
    "T1552.001": "Credentials In Files",
    "T1567.002": "Exfiltration to Cloud Storage",
    "T1621": "Multi-Factor Authentication Request Generation"
   },
   "lags": []
  }
 ],
 "geo": []
};
