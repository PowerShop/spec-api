"use client";

import { useState } from "react";
import RequestBodyConfig from "@/components/RequestBodyConfig";
import ResponseConfig from "@/components/ResponseConfig";
import OutputDisplay from "@/components/OutputDisplay";
import { parseQueryParams, generateRequestBody, generateResponse200 } from "@/lib/utils";

export default function Home() {
  // Form State
  const [group, setGroup] = useState("");
  const [apiName, setApiName] = useState("");
  const [method, setMethod] = useState("GET");
  const [endpoint, setEndpoint] = useState("");
  const [params, setParams] = useState("");
  const [header, setHeader] = useState("Authorization: Bearer {token}");
  
  // Request Body State
  const [requestBodySimpleFields, setRequestBodySimpleFields] = useState<
    Array<{ name: string }>
  >([]);
  const [requestBodyNestedGroups, setRequestBodyNestedGroups] = useState<
    Array<{ groupName: string; fields: Array<{ name: string }> }>
  >([]);
  
  const [description, setDescription] = useState("");
  const [auth, setAuth] = useState("JWT");
  const [responseErrors, setResponseErrors] = useState<string[]>([
    "401 Unauthorized",
    "500 Internal Server Error",
  ]);

  // Response 200 Config
  const [includeStatusCode, setIncludeStatusCode] = useState(true);
  const [includeServerTime, setIncludeServerTime] = useState(true);
  const [includeMessage, setIncludeMessage] = useState(false);
  const [messageText, setMessageText] = useState("");
  const [dataFields, setDataFields] = useState<
    Array<{
      groupName: string;
      checked: boolean;
      fields: Array<{ name: string }>;
    }>
  >([]);

  const [condition, setCondition] = useState("");

  const errorOptions = [
    "400 Bad Request",
    "401 Unauthorized",
    "404 Not found",
    "500 Internal Server Error",
    "403 Forbidden",
    "409 Conflict",
    "422 Unprocessable Entity",
  ];

  const handleErrorToggle = (error: string) => {
    setResponseErrors((prev) =>
      prev.includes(error) ? prev.filter((e) => e !== error) : [...prev, error]
    );
  };

  // Generate output
  const queryParams = parseQueryParams(endpoint, params);
  const requestBody = generateRequestBody(
    requestBodySimpleFields,
    requestBodyNestedGroups
  );
  const response200 = generateResponse200({
    includeStatusCode,
    includeServerTime,
    includeMessage,
    messageText,
    dataFields,
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100 py-8 px-4">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-8 text-slate-800">
          API Spec Generator
        </h1>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Input Form */}
          <div className="bg-white rounded-2xl shadow-lg p-8 space-y-6">
            <h2 className="text-2xl font-semibold text-slate-700 mb-4">Input Form</h2>

            {/* Group */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Group (Optional)
              </label>
              <input
                type="text"
                value={group}
                onChange={(e) => setGroup(e.target.value)}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., Auth, Event, News"
              />
            </div>

            {/* API Name */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                API Name (Optional)
              </label>
              <input
                type="text"
                value={apiName}
                onChange={(e) => setApiName(e.target.value)}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., Login, Get All Events"
              />
            </div>

            {/* Method */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Method <span className="text-red-500">*</span>
              </label>
              <select
                value={method}
                onChange={(e) => setMethod(e.target.value)}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="GET">GET</option>
                <option value="POST">POST</option>
                <option value="PUT">PUT</option>
                <option value="DELETE">DELETE</option>
              </select>
            </div>

            {/* Endpoint */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Endpoint <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={endpoint}
                onChange={(e) => setEndpoint(e.target.value)}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., /auth/login or /event?page=1&page_size=50"
              />
            </div>

            {/* Params */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Path Params (Optional)
              </label>
              <textarea
                value={params}
                onChange={(e) => setParams(e.target.value)}
                rows={3}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., /news?tag_name=วารสาร&is_active=true&page=1&page_size=50"
              />
            </div>

            {/* Header */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Header (Optional)
              </label>
              <textarea
                value={header}
                onChange={(e) => setHeader(e.target.value)}
                rows={2}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., Authorization: Bearer {token}"
              />
            </div>

            {/* Request Body */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Request Body Configuration
              </label>
              <RequestBodyConfig
                simpleFields={requestBodySimpleFields}
                setSimpleFields={setRequestBodySimpleFields}
                nestedGroups={requestBodyNestedGroups}
                setNestedGroups={setRequestBodyNestedGroups}
              />
            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Description <span className="text-red-500">*</span>
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={3}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="e.g., เข้าสู่ระบบ, เรียกดูข้อมูลทั้งหมด"
              />
            </div>

            {/* Auth */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Auth
              </label>
              <select
                value={auth}
                onChange={(e) => setAuth(e.target.value)}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="None">None</option>
                <option value="JWT">JWT</option>
              </select>
            </div>

            {/* Response Error */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Response Error (Multi-Select)
              </label>
              <div className="border border-slate-300 rounded-lg p-4 space-y-2 max-h-48 overflow-y-auto">
                {errorOptions.map((error) => (
                  <label key={error} className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={responseErrors.includes(error)}
                      onChange={() => handleErrorToggle(error)}
                      className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                    />
                    <span className="text-sm text-slate-700">{error}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Response 200 Configuration */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-3">
                Response 200 Configuration
              </label>
              <ResponseConfig
                includeStatusCode={includeStatusCode}
                setIncludeStatusCode={setIncludeStatusCode}
                includeServerTime={includeServerTime}
                setIncludeServerTime={setIncludeServerTime}
                includeMessage={includeMessage}
                setIncludeMessage={setIncludeMessage}
                messageText={messageText}
                setMessageText={setMessageText}
                dataFields={dataFields}
                setDataFields={setDataFields}
              />
            </div>

            {/* Condition */}
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">
                Condition (Optional)
              </label>
              <textarea
                value={condition}
                onChange={(e) => setCondition(e.target.value)}
                rows={3}
                className="w-full px-4 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="เงื่อนไข..."
              />
            </div>
          </div>

          {/* Right Column - Output Display */}
          <div className="bg-white rounded-2xl shadow-lg p-8">
            <h2 className="text-2xl font-semibold text-slate-700 mb-4">Output Preview</h2>
            <OutputDisplay
              apiName={apiName}
              method={method}
              endpoint={endpoint}
              description={description}
              header={header}
              params={params}
              queryParams={queryParams}
              requestBody={requestBody}
              response200={response200}
              responseErrors={responseErrors}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
