import React from 'react';

const CustomScanEngineComponent = () => {
  return (
    <div className="max-w-7xl mx-auto p-6 bg-gray-50 h-screen font-mono text-sm">
      <h1 className="text-xl font-semibold text-gray-800 mb-6 border-b border-dashed border-gray-300 pb-2">
        Update Scan Engine
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Panel - Code Editor Style */}
        <div className="bg-black text-green-400 p-6 rounded-lg shadow-xl font-mono text-xs leading-relaxed overflow-x-auto">
          <div className="flex items-center gap-3 mb-4">
            <span className="text-gray-500">Engine Name :</span>
            <input
              type="text"
              value="Custom Scan 1"
              readOnly
              className="bg-gray-900 text-cyan-300 px-3 py-1 rounded border border-gray-700 focus:outline-none"
            />
          </div>

          <pre className="text-gray-400">
{`1   ...
2   description: Scout given directories to respond to the user's requests
3   argument-hint: [user-prompt] [scale]
4   ...
5
6   ## Purpose
7   Search the codebase for files needed to complete the task using a fast, token efficient agent.
8
9   ## User's requests & target directories
10  user_requests=$ARGUMENTS=/user_requests>
11
12  ## Variables
13
14  USER_PROMPT: $1
15  SCALE: $2 (defaults to 3)
16  RELEVANT_FILE_OUTPUT_DIR: 'plans/scouts/'
17
18  ## Workflow:
19  - Write a prompt for "SCALE" number of agents to the Task tool that will immediately call the
20    Bash tool to run these commands to kick off your agents to conduct the search:
21     - gemini -p "[prompt]" --model gemini-2.5-flash-preview-09-2025 {{if count <= 3
22       --opencode run "[prompt]" --model opencode/grok-code" {{if count > 3 and count < 6}}
23     - if count >= 6, spawn default 'Explore' subagents to search the codebase in parallel`}
          </pre>
        </div>

        {/* Right Panel - YAML Configuration Info */}
        <div className="bg-white border border-gray-200 rounded-lg shadow-lg p-6">
          <h2 className="text-lg font-bold text-indigo-700 mb-4">YAML Configuration</h2>
          <p className="text-gray-700 leading-relaxed mb-6">
            reNgine supports YAML based configurations for Customizing the scan. The
            default settings are given below, you may choose to proceed with the default
            settings or configure it according to your choice.
          </p>

          <h3 className="text-md font-semibold text-blue-600 mb-2">
            reNgine YAML Documentation
          </h3>
          <p className="text-gray-600 mb-4">
            To learn more about YAML config, visit the official documentation at{" "}
            <a
              href="https://rengine.wiki/penetration-testing/scan_engine/"
              className="text-blue-500 underline hover:text-blue-700"
              target="_blank"
              rel="noopener noreferrer"
            >
              https://rengine.wiki/penetration-testing/scan_engine/
            </a>
          </p>

          <div className="bg-red-50 border-l-4 border-red-500 p-4 rounded">
            <p className="text-red-800 font-bold text-lg">Note: Invalid YAML configuration may crash scans.</p>
            <p className="text-red-700 mt-2">
              PLEASE DO NOT MODIFY THE CONFIGURATION UNLESS YOU KNOW WHAT YOU ARE DOING.
            </p>
            <p className="text-red-700 mt-2">
              Its default YAML configuration doesn't automatically load, download default
              configuration
              from here and paste it (Firefox may have issues loading default YAML configuration).
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomScanEngineComponent;