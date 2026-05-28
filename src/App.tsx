/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Hero } from "./components/sections/Hero";
import { CurrentArchitecture } from "./components/sections/CurrentArchitecture";
import { AIVision } from "./components/sections/AIVision";
import { SemanticGraph } from "./components/sections/SemanticGraph";
import { AgentSystem } from "./components/sections/AgentSystem";
import { Roadmap } from "./components/sections/Roadmap";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 selection:bg-indigo-500/20 text-slate-900">
      <main>
        <Hero />
        <CurrentArchitecture />
        <AIVision />
        <SemanticGraph />
        <AgentSystem />
        <Roadmap />
      </main>
    </div>
  );
}
