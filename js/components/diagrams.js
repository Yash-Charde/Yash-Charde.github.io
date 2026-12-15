import { html } from '../react.js';

/* Architecture diagrams. Classes (dg-*) are styled in css/style.css. */

export const FlDiagram = () => html`
<svg viewBox="0 0 720 300" role="img" aria-labelledby="fl-t fl-d">
                <title id="fl-t">Federated learning architecture</title>
                <desc id="fl-d">Ten EC2 workers upload local weights to S3. An S3 event triggers a Lambda aggregator, which produces a global model for the next round. Edge devices running IoT Greengrass components, triggered over MQTT, upload models with scoped permissions.</desc>
                <defs>
                  <marker id="arr-fl" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path className="dg-arrow" d="M1.5 1.5 L8.5 5 L1.5 8.5"/></marker>
                </defs>

                <path className="dg-edge" d="M615,60 V26 H100 V58" markerEnd="url(#arr-fl)"/>
                <path className="dg-flow" d="M615,60 V26 H100 V58"/>
                <text className="dg-label" x="357" y="16" textAnchor="middle">global model for the next round</text>

                <rect className="dg-box" x="20" y="60" width="160" height="64" rx="6"/>
                <text className="dg-title" x="100" y="88" textAnchor="middle">EC2 workers</text>
                <text className="dg-sub" x="100" y="106" textAnchor="middle">10 nodes, LeNet-5</text>

                <path className="dg-edge" d="M180,92 H285" markerEnd="url(#arr-fl)"/>
                <path className="dg-flow" d="M180,92 H285"/>
                <text className="dg-label" x="232" y="82" textAnchor="middle">local weights</text>

                <rect className="dg-box" x="285" y="60" width="140" height="64" rx="6"/>
                <text className="dg-title" x="355" y="88" textAnchor="middle">Amazon S3</text>
                <text className="dg-sub" x="355" y="106" textAnchor="middle">model updates</text>

                <path className="dg-edge" d="M425,92 H530" markerEnd="url(#arr-fl)"/>
                <path className="dg-flow" d="M425,92 H530"/>
                <text className="dg-label" x="477" y="82" textAnchor="middle">S3 event</text>

                <rect className="dg-box is-a" x="530" y="60" width="170" height="64" rx="6"/>
                <text className="dg-title" x="615" y="88" textAnchor="middle">AWS Lambda</text>
                <text className="dg-sub" x="615" y="106" textAnchor="middle">aggregator</text>

                <rect className="dg-box is-t" x="20" y="196" width="160" height="64" rx="6"/>
                <text className="dg-title" x="100" y="224" textAnchor="middle">Edge devices</text>
                <text className="dg-sub" x="100" y="242" textAnchor="middle">AWS IoT Greengrass</text>

                <path className="dg-edge" d="M180,228 H355 V126" markerEnd="url(#arr-fl)"/>
                <path className="dg-flow" d="M180,228 H355 V126"/>
                <text className="dg-label" x="192" y="219">MQTT trigger</text>
                <text className="dg-label" x="192" y="247">scoped upload</text>

                <text className="dg-num" x="470" y="210">97.69%</text>
                <text className="dg-label" x="470" y="230">accuracy, 10 cloud workers</text>
                <text className="dg-num" x="470" y="262">97.39%</text>
                <text className="dg-label" x="470" y="282">accuracy, Greengrass edge</text>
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
