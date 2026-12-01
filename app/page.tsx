import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/sections/hero"
import { AboutSection } from "@/components/sections/about"
import { TimelineSection } from "@/components/sections/timeline"
import { TracksSection } from "@/components/sections/tracks"
import { CFPSection } from "@/components/sections/cfp"
import { SubmissionSection } from "@/components/sections/submission"
import { CommitteeSection } from "@/components/sections/committee"
import { RegistrationSection } from "@/components/sections/registration"
import { ContactSection } from "@/components/sections/contact"
import { Footer } from "@/components/footer"
import type { ReactNode } from "react"

const onsite: [time: string, event: ReactNode][] = [
  ["8:00–8:30 AM", "Breakfast"],
  ["8:30–9:00 AM", "Conference inauguration - Dr. Hardik A. Gohel, Conference General Chair"],
  [
    "9:00–10:00 AM",
    <div key="morning-keynotes">
      <p className="font-semibold">Keynote Speakers</p>
      <ol className="mt-2 list-decimal space-y-2 pl-6">
        <li>Somnath Banerjee, Fellow, British Computer Society, United Kingdom</li>
        <li>Vishnu Gatla, F5 Inc., United States</li>
        <li>Shiva Krishna Kodithyala, Technology Leader, United States</li>
        <li>Linga Reddy Alva, Independent Researcher, United States</li>
      </ol>
    </div>,
  ],
  ["10:00–10:15 AM", "Break"],
  ["10:15 AM–1:00 PM", "Session 1 paper presentations, chaired by Erdogan Dogdu from Angelo State University"],
  ["1:00–2:00 PM", "Lunch"],
  ["2:00–2:30 PM", "Keynote by Arindam Chakraborty, Visa Inc."],
  ["2:30–4:00 PM", "Session 2 paper presentations, chaired by Kapil Rathod, Principal Associate at Capital One"],
  ["4:00–4:30 PM", "Awards ceremony by Dr. Aobo Jin, Organizing Committee Chair"],
  ["4:30–5:00 PM", "Closing ceremony"],
]
const sessions = [
  { day: 10, number: 1, chair: "Dr. Erdogan Dogdu, Angelo State University", papers: ["4 · Vishnu Gatla · Q-PathGuard: Runtime Verification and Downgrade-Resistant Migration of Post-Quantum Cryptography Across Distributed Service Paths", "20 · Maulik Bhatt · SecureFlow: A Multi-Stage LLM-Augmented Pipeline for Policy-Enforced Secure Code Generation in CI/CD Environments", "41 · Manjunath Venkatram · Automated Root Cause Analysis for AIOps: A Privacy-Preserving Local GPU-Accelerated Approach", "45 · Kapil Rathod · AI-Guided Security Assurance Framework for Cloud Migration of Financial Systems: Preserving Transaction Integrity and Access Controls", "80 · Vijay Sudhakar · What ‘Trustworthy’ Actually Means: A Foundational Framework of Pillars, Tensions, Layers, and Threats for Secure and Trustworthy AI", "128 · Shiva Krishna Kodithyala · AI-Driven Risk-Adaptive Security Gates for Secure Cloud-Native CI/CD Pipelines", "129 · Shiva Krishna Kodithyala · Explainable AI-Based Continuous Trust Assessment for Secure Microservice Deployments"] },
  { day: 10, number: 2, chair: "Kapil Rathod, Principal Associate at Capital One at Houston", papers: ["61 · Soham Marik · Evidence-Bound Runtime Permission for Learning-Enabled Distribution Control", "75 · Saikat Chakraborty · VITAL-Q: Predicting Verification Latency for Post-Quantum Archival Evidence", "116 · Erdogan Dogdu · Retrieval-Based CWE Classification through CVE Label Aggregation", "29 · Jagan Mohan Reddy Danda · GenDepTrace: Evidence-Aware Dependency Governance for Generative-AI-Generated Software", "121 · Erdogan Dogdu · Measure, Then Ship: Lessons from a Partly Pre-Registered Evaluation of Offline CTI-Report-to-ATT&CK Mapping"] },
  { day: 10, number: 3, chair: "Anuj Potdar", papers: ["3 · Jayapragash Dakshnamurthy · Weight-Only Spectral Detection of Neural Network Overfitting Using Random Matrix Theory: An Empirical Evaluation on Deep Convolutional and Fully Connected Architectures", "30 · Nitin Garg · Auditable Requirement Guardrails for Trusted Automated Decision Systems: A Deterministic Fidelity Benchmark", "46 · Devanand Shivaji Patil · Graph Neural Network-Assisted Deep Reinforcement Learning for Joint Communication: Computing Resource Allocation in 6G Edge Networks", "50 · Ikhtiar Khoso · Generative AI Tools to Support Startups: Insights from MIT’s Entrepreneurial Ecosystem", "54 · Nana Kwame Gyamfi · System Call-Based Malware Detection Using Advanced Machine Learning Techniques", "56 · Sriram Adityan Ashok Kumar Adithyan · Cloud On-Ramp Selection Framework: A Decision Model for Direct Connect, VPN, and SD-WAN Transit Paths in Enterprise Hybrid Networks"] },
  { day: 10, number: 4, chair: "Prashant Vajapayee", papers: ["10 · Suresh Kumar Uppada · Secure Software Supply Chain Automation for Government-Critical Systems: An SLSA-Aligned CI/CD Reference Architecture", "28 · Shashank Nigam · SoK: Measuring and Diagnosing Closed-Loop Generative-AI Red and Blue Team Automation", "67 · Aakarsh Etar · Shot and Device Noise in Quantum Membership Inference: An Exploratory Hardware Study", "76 · Shreyas Shah · An End-to-End Data Engineering Pipeline for Quantum Machine Learning Based Healthcare Prediction", "78 · Ashish Misra · Multi-Objective Evolutionary Optimisation of Graph Attention Networks for an Intelligent Intrusion Detection System", "95 · Sashidhar Chinthala · Cyber-Resilient Smart Cities: A Multi-Layer Security Framework"] },
  { day: 10, number: 5, chair: "Manisha Nagpal", papers: ["70 · Biky Chouhan · AgentIAM: A Least-Privilege Identity and Access Management Framework for Autonomous AI Agents in AWS Cloud Environments", "99 · Sankalp Shrivastava · Vulnerability-Informed Quantum Exposure Assessment: An Evidence-Based Trust Framework for Enterprise Servers", "127 · Lingareddy Alva · Reconciliation as a Security Signal: AI-Driven Integrity Monitoring Against Data Poisoning in ERP-to-Lakehouse Financial Pipelines", "102 · Sudheer Obbu · The Prompt Gateway: A Policy-Enforcing Pre-Invocation Layer for Bounded, Auditable, and Cost-Aware LLM Use", "133 · Rajani Kant · A Governance-Aware Explainable AI Framework for Enterprise Cybersecurity: Architecture and Evaluation Methodology", "85 · Aditya Ranjan · Governance as Code: Release Gates and Post-Quantum-Signed Evidence Ledgers for Auditable AI Deployment", "86 · Aditya Ranjan · What Does Quantum-Safe Authentication Cost a Byzantine Fault-Tolerant Cluster? A Measurement-Driven Simulation and a Vote-Bundling Mitigation", "126 · Lingareddy Alva · When Natural Language Becomes an Attack Surface: Guarding Text-to-SQL Agents Against Prompt-Injected Queries on Financial Data Platforms"] },
  { day: 11, number: 6, chair: "Biky Chouhan", papers: ["5 · Kanchan Dilip Gondiker · Cross-Operator Responsible Gambling Enforcement in Regulated Sports Betting: A Privacy-Preserving Framework for AI-Driven Behavioral Risk Detection and Self-Exclusion Matching", "6 · Vivek Kumar · PAARA: A Connector-Layer Governance Methodology for Privacy and Trust in Enterprise Generative AI Systems", "7 · Rakesh Rai · Artificial Intelligence as a Cybersecurity Threat: A Survey of Adversarial Machine Learning, AI-Generated Malware, and Autonomous Attack Agents", "11 · Pinaki Banerjee · From Detection to Remediation: A Human-in-the-Loop Generative AI Pipeline for Healthcare Application Security", "26 · Ankit Sharma · A Risk-Aware, Human-Supervised Agentic AI Framework for Warehouse Disruption Recovery", "36 · Apurva Gaurav · Proof Before Transfer: Leakage-Resistant Qualification for Post-Quantum TLS Intrusion-Detection Studies"] },
  { day: 11, number: 7, chair: "Linga Reddy Alva", papers: ["39 · Srikumar Nayak · Security-Constrained Quantum Advantage in Hybrid Quantum–Classical Systems", "47 · Archana Sundar · The Pre-Redaction Exposure Window in Real-Time Voice AI Applications", "49 · Vidyasagar Palla · PP-HAMV: A Privacy-Preserving Framework for Verifying Homomorphic Encryption-Based AI Inference", "59 · Kuldeep Marganache · Controlling Agentic Sprawl in Financial AI Systems Using Reinforcement Learning and API Governance", "66 · Utham Kumar Anugula Sethupathy · Policy-Governed Agentic Cyber Defense for Critical Payment Infrastructure: Bounded Autonomy for Threat Detection and Response", "77 · Nipoon Donta · QVAE-VQC: A Label-Efficient Quantum Cascade for Financial Fraud Detection"] },
  { day: 11, number: 8, chair: "Aditya Ranjan", papers: ["21 · Sambit Dhar · ChronoShield: Entropy-Guided Temporal Intelligence for Real-Time Adaptive Network Intrusion Detection", "39 · Srikumar Nayak · Security-Constrained Quantum Advantage in Hybrid Quantum–Classical Systems", "42 · Mitikiri Manjunath · OjasRaksha: A DPDP-Aligned Decentralized Healthcare Data Governance Framework Using Hedera, Smart Contracts, and Encrypted IPFS", "111 · Varun Pandey · Quantum-Safe Migration of Critical Payment Infrastructure"] },
  { day: 11, number: 9, chair: "Anurag Reddy", papers: ["84 · Santhosh Pogaku · Evaluating Verification Robustness Against Prompt Injection in Financial Document AI", "90 · Kapil Jadhav · Self-Healing Microservice Architectures: Automated Fault Detection and Recovery in Distributed Systems", "108 · Himanshu Pathak · PATCH GATE: A Risk Adaptive Verification Framework for Quality and Security of AI Generated Software Changes", "112 · VenkateshPrabu Parthasarathy · Agentic AI in Supply Chains: A Reference Architecture and a Simulation Study of Information Sharing, Order Damping, and Backup Sourcing", "130 · Pushpjeet Shrivastava · CryptoSBOM-PQ: Detecting Hidden and Transitive Cryptographic Dependencies for Post-Quantum Migration", "81 · Himanshu Pathak · Passing Tests Is Not Enough: Joint Quality and Security Risk Profiling of AI-Generated Software Changes"] },
]

function ScheduleSection() {
  return (
    <section id="schedule" aria-labelledby="schedule-heading" className="scroll-mt-16 bg-secondary/20 py-20">
      <div className="mx-auto max-w-5xl space-y-10 px-4 sm:px-6 lg:px-8">
        <header className="text-center">
          <h2 id="schedule-heading" className="text-3xl font-bold sm:text-4xl">Conference Schedule</h2>
          <p className="mt-3 text-muted-foreground">December 10–11, 2026 · All times are Central Standard Time (San Antonio, UTC−6).</p>
        </header>
        {[10, 11].map((day) => (
          <section key={day} className="space-y-4" aria-labelledby={"schedule-day-" + day}>
            <h3 id={"schedule-day-" + day} className="text-2xl font-semibold">{day === 10 ? "Thursday" : "Friday"}, December {day}</h3>
            {day === 10 && (
              <div className="rounded-xl border bg-card p-4 sm:p-6">
                <h4 className="font-semibold">In person · The Alamo Boardroom, The University of Texas at San Antonio Downtown Campus</h4>
                <p className="text-muted-foreground">At 501 W Durango Blvd, San Antonio, TX 78207</p>
                <dl className="mt-3 divide-y">
                  {onsite.map(([time, event]) => (
                    <div key={time} className="grid gap-1 py-2 sm:grid-cols-[12rem_1fr] sm:gap-4">
                      <dt className="font-medium">{time}</dt><dd>{event}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
            {sessions.filter((session) => session.day === day).map((session) => (
              <div key={session.number}>
                {(session.number === 3 || session.number === 6) && (
                  <p className="mb-4 text-muted-foreground">Online via Google Meet · {day === 10 ? "8:00–11:00 AM" : "8:00–10:00 AM"} · Parallel sessions</p>
                )}
                <details className="rounded-xl border bg-card p-4 sm:p-6">
                  <summary className="cursor-pointer font-semibold">Session {session.number} · Chair: {session.chair}</summary>
                  <table className="mt-3 w-full text-left">
                    <thead>
                      <tr className="border-b">
                        <th scope="col" className="py-2 pr-3">Paper ID</th>
                        <th scope="col" className="py-2 pr-3">Paper Title</th>
                        <th scope="col" className="py-2">Presenter</th>
                      </tr>
                    </thead>
                    <tbody>
                      {session.papers.map((paper) => {
                        const [id, presenter, title] = paper.split(" · ")
                        return (
                          <tr key={id} className="border-b last:border-0">
                            <td className="py-2 pr-3 align-top tabular-nums">{id}</td>
                            <td className="py-2 pr-3 align-top">{title}</td>
                            <td className="py-2 align-top">{presenter}</td>
                          </tr>
                        )
                      })}
                    </tbody>
                  </table>
                </details>
              </div>
            ))}
          </section>
        ))}
      </div>
    </section>
  )
}

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />
      <HeroSection />
      <AboutSection />
      <TimelineSection />
      <ScheduleSection />
      <TracksSection />
      <CFPSection />
      <SubmissionSection />
      <CommitteeSection />
      <RegistrationSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
