import { html } from '../react.js';

/* Architecture diagrams. Classes (dg-*) are styled in css/style.css. */

export const FlDiagram = () => html`
<svg viewBox="0 0 720 310" role="img" aria-labelledby="fl-t fl-d">
  <title id="fl-t">Federated learning architecture</title>
  <desc id="fl-d">Ten EC2 workers each train LeNet-5 on their own MNIST partition and upload local models to an S3 local bucket. Each upload triggers a Lambda aggregator, which runs federated averaging once all ten local models are in, evaluates the result, and writes the next global model and per-round metrics to an S3 global bucket. Workers download the global model to start the next round. In the edge version, each worker runs AWS IoT Greengrass Core, and worker 0 publishes an MQTT message on a next-round topic to start each round.</desc>
  <defs>
    <marker id="arr-fl" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path className="dg-arrow" d="M1.5 1.5 L8.5 5 L1.5 8.5"/></marker>
  </defs>

  <rect className="dg-box is-t" x="14" y="14" width="200" height="50" rx="6"/>
  <text className="dg-title" x="114" y="36" textAnchor="middle">MQTT next-round topic</text>
  <text className="dg-sub" x="114" y="53" textAnchor="middle">worker 0 publishes (edge)</text>
  <path className="dg-edge" d="M110,64 V104" markerEnd="url(#arr-fl)"/>
  <path className="dg-flow" d="M110,64 V104"/>
  <text className="dg-label" x="118" y="90">starts each round</text>

  <rect className="dg-box" x="20" y="106" width="180" height="92" rx="6"/>
  <text className="dg-title" x="110" y="132" textAnchor="middle">10 workers</text>
  <text className="dg-sub" x="110" y="152" textAnchor="middle">EC2, LeNet-5, own data</text>
  <text className="dg-sub" x="110" y="170" textAnchor="middle">5 epochs per round</text>
  <text className="dg-sub" x="110" y="188" textAnchor="middle">+ Greengrass Core (edge)</text>

  <path className="dg-edge" d="M200,128 C250,128 250,62 298,62" markerEnd="url(#arr-fl)"/>
  <path className="dg-flow" d="M200,128 C250,128 250,62 298,62"/>
  <text className="dg-label" x="258" y="122">local model</text>

  <rect className="dg-box" x="300" y="30" width="150" height="64" rx="6"/>
  <text className="dg-title" x="375" y="57" textAnchor="middle">S3 local bucket</text>
  <text className="dg-sub" x="375" y="76" textAnchor="middle">updates/</text>

  <path className="dg-edge" d="M450,62 C500,62 500,130 548,130" markerEnd="url(#arr-fl)"/>
  <path className="dg-flow" d="M450,62 C500,62 500,130 548,130"/>
  <text className="dg-label" x="470" y="52">upload event</text>

  <rect className="dg-box is-a" x="550" y="110" width="150" height="76" rx="6"/>
  <text className="dg-title" x="625" y="138" textAnchor="middle">AWS Lambda</text>
  <text className="dg-sub" x="625" y="157" textAnchor="middle">FedAvg once all</text>
  <text className="dg-sub" x="625" y="174" textAnchor="middle">10 arrive, evaluate</text>

  <path className="dg-edge" d="M550,170 C500,170 500,236 452,236" markerEnd="url(#arr-fl)"/>
  <path className="dg-flow" d="M550,170 C500,170 500,236 452,236"/>
  <text className="dg-label" x="470" y="262">global model + metrics</text>

  <rect className="dg-box" x="300" y="204" width="150" height="64" rx="6"/>
  <text className="dg-title" x="375" y="231" textAnchor="middle">S3 global bucket</text>
  <text className="dg-sub" x="375" y="250" textAnchor="middle">models/, metrics/</text>

  <path className="dg-edge" d="M300,236 C250,236 250,178 202,178" markerEnd="url(#arr-fl)"/>
  <path className="dg-flow" d="M300,236 C250,236 250,178 202,178"/>
  <text className="dg-label" x="208" y="230">global model</text>

  <text className="dg-label" x="20" y="226">5 rounds, FedAvg</text>

  <text className="dg-num" x="20" y="266">97.69%</text>
  <text className="dg-label" x="128" y="266">cloud accuracy</text>
  <text className="dg-num" x="20" y="300">97.39%</text>
  <text className="dg-label" x="128" y="300">edge accuracy</text>
</svg>
`;

export const FaceDiagram = () => html`
<svg viewBox="0 0 720 300" role="img" aria-labelledby="face-t face-d">
                <title id="face-t">Face recognition pipeline architecture</title>
                <desc id="face-d">A client calls a stateless web tier, which checks DynamoDB for a cached result and stores images in S3. Requests go onto an SQS queue consumed by PyTorch inference workers. An autoscaler reads the queue depth and scales the workers between 0 and 15 EC2 instances. Workers read images from S3 and write results to DynamoDB.</desc>
                <defs>
                  <marker id="arr-face" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path className="dg-arrow" d="M1.5 1.5 L8.5 5 L1.5 8.5"/></marker>
                </defs>

                <rect className="dg-box" x="12" y="50" width="100" height="64" rx="6"/>
                <text className="dg-title" x="62" y="78" textAnchor="middle">Client</text>
                <text className="dg-sub" x="62" y="96" textAnchor="middle">image request</text>

                <path className="dg-edge" d="M112,82 H148" markerEnd="url(#arr-face)"/>
                <rect className="dg-box" x="148" y="50" width="124" height="64" rx="6"/>
                <text className="dg-title" x="210" y="78" textAnchor="middle">Web tier</text>
                <text className="dg-sub" x="210" y="96" textAnchor="middle">stateless EC2</text>

                <path className="dg-edge" d="M272,82 H312" markerEnd="url(#arr-face)"/>
                <path className="dg-flow" d="M272,82 H312"/>
                <rect className="dg-box is-a" x="312" y="50" width="112" height="64" rx="6"/>
                <text className="dg-title" x="368" y="78" textAnchor="middle">Amazon SQS</text>
                <text className="dg-sub" x="368" y="96" textAnchor="middle">request queue</text>

                <path className="dg-edge" d="M424,82 H464" markerEnd="url(#arr-face)"/>
                <path className="dg-flow" d="M424,82 H464"/>
                <rect className="dg-box is-t" x="464" y="50" width="244" height="64" rx="6"/>
                <text className="dg-title" x="586" y="78" textAnchor="middle">Inference workers</text>
                <text className="dg-sub" x="586" y="96" textAnchor="middle">PyTorch on EC2, 0 to 15 instances</text>

                <path className="dg-edge" d="M160,114 L62,190" markerEnd="url(#arr-face)"/>
                <path className="dg-edge" d="M232,114 V190" markerEnd="url(#arr-face)"/>
                <text className="dg-label" x="240" y="156">cache check</text>

                <rect className="dg-box" x="12" y="190" width="100" height="56" rx="6"/>
                <text className="dg-title" x="62" y="214" textAnchor="middle">Amazon S3</text>
                <text className="dg-sub" x="62" y="232" textAnchor="middle">images</text>

                <rect className="dg-box" x="148" y="190" width="124" height="56" rx="6"/>
                <text className="dg-title" x="210" y="214" textAnchor="middle">DynamoDB</text>
                <text className="dg-sub" x="210" y="232" textAnchor="middle">results, cache</text>

                <path className="dg-edge" d="M368,114 V190" markerEnd="url(#arr-face)"/>
                <text className="dg-label" x="376" y="156">queue depth</text>
                <rect className="dg-box" x="312" y="190" width="112" height="56" rx="6"/>
                <text className="dg-title" x="368" y="214" textAnchor="middle">Autoscaler</text>
                <text className="dg-sub" x="368" y="232" textAnchor="middle">Python</text>

                <path className="dg-edge" d="M424,218 H590 V116" markerEnd="url(#arr-face)"/>
                <text className="dg-label" x="436" y="210">scale 0 to 15</text>

                <path className="dg-edge" d="M650,116 V282 H62 V248"/>
                <path className="dg-edge" d="M232,282 V248"/>
                <text className="dg-label" x="350" y="274" textAnchor="middle">reads images, writes results</text>
              </svg>
`;
