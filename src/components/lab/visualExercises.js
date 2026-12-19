function choice(task, label, options, outcomes, target) {
  return {
    task,
    controls: [{ label, options }],
    initial: [1 - target],
    goal: [target],
    observe: ([selection]) => outcomes[selection],
  };
}

export const VISUAL_EXERCISES = {
  'switch': choice(
    'Restore connectivity from a desk to printers on VLAN 20.',
    'Desk access VLAN', ["10","20"],
    ["Frames remain in the office broadcast domain.","Printer discovery reaches the printer VLAN."], 1,
  ),
  'rack-server': choice(
    'Keep the running server online after either power feed fails.',
    'PSU connections', ["Separate A and B feeds","Both on feed A"],
    ["A single feed loss leaves one powered supply.","Losing A removes both inputs."], 0,
  ),
  'ups': choice(
    'Keep the network online through a 10-minute outage with 120 Wh of usable battery energy. Assume constant load and ignore conversion loss.',
    'Protected load', ["900 W","600 W"],
    ["Estimated runtime is 8 minutes.","Estimated runtime is 12 minutes."], 1,
  ),
  'patch-panel': choice(
    'Activate the desk wired to jack B12 using a live switch port.',
    'Patched jack', ["B12","B11"],
    ["Continuity runs from the live switch port to the requested desk.","The adjacent desk gets link. B12 stays down."], 0,
  ),
  'router': choice(
    'Deliver traffic to a directly attached 10.2.0.0/24 branch network.',
    'Egress for 10.2.0.7', ["WAN default","Branch interface"],
    ["The upstream drops the private destination.","The router resolves the host on its branch LAN."], 1,
  ),
  'access-point': choice(
    'Reduce overlap with a nearby 2.4 GHz AP fixed to channel 1. Use 20 MHz channels.',
    'Local channel', ["6","2"],
    ["The two channel assignments no longer overlap.","The two channels overlap across much of their bandwidth."], 0,
  ),
  'cloud': choice(
    'Keep the service available through loss of one availability zone. Assume both replicas are healthy and traffic can reach either.',
    'Replica placement', ["Same zone","Separate zones"],
    ["One zone outage removes both replicas.","One replica remains reachable after a zone outage."], 1,
  ),
  'firewall-3d': choice(
    'Permit clients to reach an HTTPS service while keeping the admin port private.',
    'Inbound policy', ["Allow TCP 443 only","Allow all TCP"],
    ["HTTPS reaches the service while the admin port remains blocked.","Both the web service and admin port accept connections."], 0,
  ),
  'nas': choice(
    'Preserve a two-drive volume through one disk failure.',
    'Disk layout', ["Stripe","Mirror"],
    ["One failed disk makes blocks of the volume unavailable.","The remaining disk holds a complete copy."], 1,
  ),
  'git-workflow': choice(
    'Commit only the README while keeping an unfinished source edit in the working tree.',
    'Stage selection', ["README only","All changes"],
    ["Only the README is in the staged snapshot.","The snapshot includes the unfinished source edit."], 0,
  ),
  'vpc': choice(
    'Allow private instances to initiate internet connections through the existing NAT gateway.',
    'Private subnet default route', ["No default route","NAT gateway"],
    ["External destinations have no matching route.","Outbound connections use the gateway and replies can return."], 1,
  ),
  'lb-3d': choice(
    'Maintain a reachable backend when one zone goes offline.',
    'Backend placement', ["Two zones","Single zone"],
    ["The surviving zone can continue serving requests.","Loss of that zone removes every target."], 0,
  ),
  'osi': choice(
    'Identify where a frame with an invalid Ethernet FCS is discarded.',
    'Inspection layer', ["Network","Data link"],
    ["The bad frame is discarded before IP routing begins.","The receiver checks the FCS and discards the damaged frame."], 1,
  ),
  'tcp': choice(
    'Recover a missing segment after the retransmission timer expires.',
    'Sender action', ["Resend missing segment","Send new data only"],
    ["The receiver can deliver the newly contiguous bytes.","The receiver still has a gap in its ordered stream."], 0,
  ),
  'udp': choice(
    'Keep a live voice stream moving when a datagram arrives after its playout deadline.',
    'Receiver policy', ["Wait for late data","Skip late datagram"],
    ["Playout stalls and delay grows.","Playout continues with a brief audio gap."], 1,
  ),
  'dns': choice(
    'Refresh an expired cached address using the configured resolver.',
    'Cache policy', ["Resolve again","Reuse expired entry"],
    ["The client obtains a fresh answer and TTL.","Clients continue using the old address."], 0,
  ),
  'routing': choice(
    'Deliver 10.8.1.9 to the branch gateway instead of the default internet gateway.',
    'Branch route', ["10.8.2.0/24","10.8.1.0/24"],
    ["The destination misses the branch route and takes the default.","The more specific branch prefix matches."], 1,
  ),
  'load-balancer': choice(
    'Stop sending new requests to a target that fails its readiness check.',
    'Target policy', ["Healthy targets only","Include all registered targets"],
    ["New requests go to a ready target.","Some requests still land on the failing target."], 0,
  ),
  'auto-scaling': choice(
    'Handle a sustained queue backlog while keeping the same worker size.',
    'Worker replicas', ["1","2"],
    ["At 80 jobs per minute one worker serving 50 falls behind.","Two workers serve 100 jobs per minute and drain the backlog."], 1,
  ),
  'cicd': choice(
    'Keep a release with a failing test out of production.',
    'Deployment gate', ["Require passing tests","Deploy on build success"],
    ["The pipeline holds the release at the test stage.","The artifact ships despite a failed test."], 0,
  ),
  'kubernetes': choice(
    'Keep traffic away from pods that are running but still warming up.',
    'Service eligibility', ["Running pods","Readiness probe passing"],
    ["Requests can reach pods before initialization finishes.","Only pods ready to serve receive service traffic."], 1,
  ),
  'aws': choice(
    'Retain the previous revision after an S3 object is overwritten.',
    'Bucket setting', ["Versioning on","Versioning off"],
    ["The old version remains retrievable by version ID.","The overwrite replaces the current object without retaining a prior version."], 0,
  ),
  'azure': choice(
    'Protect a blob from accidental deletion for seven days.',
    'Storage setting', ["Soft delete off","Seven-day soft delete"],
    ["The deletion has no soft-delete recovery window.","The blob can be restored within the configured window."], 1,
  ),
  'gcp': choice(
    'Run a stateless HTTP container on a managed service that can scale to zero.',
    'Compute target', ["Cloud Run with minimum zero","Always-on VM"],
    ["Idle instances can scale down to zero.","An idle VM continues running until stopped."], 0,
  ),
  'tls': choice(
    'Verify the server identity before sending application data.',
    'Client check', ["Trust any certificate","Validate chain and hostname"],
    ["The client cannot establish that the endpoint is the intended server.","The client proceeds only with a trusted certificate for the expected host."], 1,
  ),
  'encryption': choice(
    'Keep archived backups confidential if the backup disk is lost.',
    'Storage policy', ["Encrypt with a separately managed key","Plaintext archive"],
    ["Reading the disk alone does not reveal the archive contents.","A reader of the disk can read the archived files."], 0,
  ),
  'firewall': choice(
    'Allow replies to an outbound connection without admitting unrelated inbound traffic.',
    'Return policy', ["Allow all inbound","Established traffic only"],
    ["Unrelated inbound connections also pass.","Replies match the connection state while unsolicited connections are dropped."], 1,
  ),
  'security-incident': choice(
    'Contain a compromised workstation while preserving it for investigation.',
    'Response', ["Isolate network access","Leave connected"],
    ["The host stays powered while routine network communication stops.","The host retains network access during the investigation."], 0,
  ),
  'database': choice(
    'Accelerate frequent exact lookups of a unique customer ID in a large table.',
    'Access path', ["Heap scan","Index on customer ID"],
    ["The engine may examine the entire table to locate the customer.","The engine can locate the row using the indexed key."], 1,
  ),
  'troubleshooting': choice(
    'Determine whether a failed lookup is a DNS issue when the destination IP is known.',
    'Diagnostic', ["Compare IP reachability with a DNS query","Repeat the hostname request"],
    ["The two observations separate address resolution from basic reachability.","The failure still combines name resolution and connectivity."], 0,
  ),
  'git-flow': choice(
    'Get a change reviewed before it enters the release branch.',
    'Integration path', ["Commit directly to release","Feature branch and reviewed pull request"],
    ["The release branch changes before review.","The change remains isolated until approved and merged."], 1,
  ),
  'subnet': choice(
    'Allocate the smallest conventional IPv4 subnet that supports 30 usable hosts.',
    'Prefix length', ["/27","/26"],
    ["32 total addresses leave 30 usable host addresses.","62 usable addresses exceed the required allocation."], 0,
  ),
  'terminal': choice(
    'Display the current Bash working directory without listing its contents.',
    'Command', ["ls","pwd"],
    ["The shell lists directory entries.","The shell prints its current working directory."], 1,
  ),
  'number-system': choice(
    'Represent decimal 10 as a four-bit binary value.',
    'Bit pattern', ["1010","1100"],
    ["The set bits represent eight plus two, or ten.","The set bits represent eight plus four, or twelve."], 0,
  ),
  'linux-lab': choice(
    'Include hidden files when inspecting a Linux directory.',
    'Listing', ["ls","ls -a"],
    ["Entries beginning with a dot are omitted.","The listing includes dot-prefixed entries."], 1,
  ),
  'python-lab': choice(
    'Process all three filenames in a Python list.',
    'Iteration', ["Iterate over files","Use files[0] only"],
    ["Each filename reaches the processing step once.","Only the first filename reaches the processing step."], 0,
  ),
  'sql-lab': choice(
    'Count every row including rows with a null email address.',
    'Aggregate', ["COUNT(email)","COUNT(*)"],
    ["Rows with a null email are skipped.","Every row contributes to the count."], 1,
  ),
  'system-architecture': choice(
    'Keep the web tier available when one application instance fails.',
    'Topology', ["Two healthy instances behind a balancer","Single instance"],
    ["The balancer can route to the surviving instance.","A failed instance interrupts the service."], 0,
  ),
  'cloud-migration': choice(
    'Check a migrated workload with real traffic while limiting initial exposure.',
    'Cutover', ["All traffic immediately","Small canary group first"],
    ["Every user sees errors if the new deployment fails.","Only the canary group is exposed during validation."], 1,
  ),
  'capacity-planning': choice(
    'Handle 300 requests per second while preserving at least 25 percent spare capacity. Each replica serves 100 per second.',
    'Replicas', ["4","3"],
    ["The tier uses 300 of 400 requests per second, leaving 25 percent spare.","The tier runs at full capacity with zero spare."], 0,
  ),
  'proto-page-load': choice(
    'Start loading a hostname on an empty DNS cache with no existing connections.',
    'First step', ["Send HTTPS request directly","Resolve the hostname"],
    ["The client still lacks a destination address.","The returned address supplies a destination for the connection."], 1,
  ),
  'proto-dns': choice(
    'Retrieve an IPv6 address for a hostname.',
    'Record type', ["AAAA","A"],
    ["The response provides an IPv6 address if one exists.","The response provides an IPv4 address if one exists."], 0,
  ),
  'proto-tcp': choice(
    'Complete a connection after receiving a SYN-ACK.',
    'Next client segment', ["SYN","ACK"],
    ["The handshake has no final acknowledgement.","The server receives the acknowledgement and enters established state."], 1,
  ),
  'proto-tls': choice(
    'Advertise the protocols and cipher suites supported by the connecting client.',
    'Handshake message', ["ClientHello","ServerHello"],
    ["The client offers its supported handshake parameters.","This message belongs to the responding server."], 0,
  ),
  'packet-builder': choice(
    'Request resolution of a hostname through a recursive DNS resolver.',
    'Recursion desired flag', ["Clear","Set"],
    ["The query does not ask the resolver to perform recursion.","The query requests recursive service."], 1,
  ),
  'rt-ospf-neighbor': choice(
    'Bring up an adjacency on a link whose peer uses area 0. All other settings already match.',
    'Local interface area', ["0","1"],
    ["Matching areas allow neighbor formation to proceed.","The mismatched area prevents adjacency."], 0,
  ),
  'rt-bgp-path': choice(
    'Prefer the primary of two eligible BGP paths when both otherwise tie and the backup has local preference 100.',
    'Primary local preference', ["80","120"],
    ["The router selects the backup with the higher preference.","The router selects the primary with the higher preference."], 1,
  ),
  'rt-link-failure': choice(
    'Preserve a route to the branch after its primary link fails.',
    'Backup path', ["Independent reachable next hop","None configured"],
    ["Traffic can reconverge onto the alternate path.","The branch loses its reachable path."], 0,
  ),
};
