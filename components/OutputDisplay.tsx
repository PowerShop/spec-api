import React from "react";

interface Props {
  apiName: string;
  method: string;
  endpoint: string;
  description: string;
  header: string;
  params: string;
  queryParams: string;
  requestBody: string;
  response200: string;
  responseErrors: string[];
}

export default function OutputDisplay({
  apiName,
  method,
  endpoint,
  description,
  header,
  params,
  queryParams,
  requestBody,
  response200,
  responseErrors,
}: Props) {
  const copyToClipboard = () => {
    const methodEndpoint = `${method}\t${endpoint}`;
    const responseErrorStr = responseErrors.join("\n");

    // Column order: API Name, Method + Endpoint, Description, Headers, Path Params, Query Params, Request Body, Response 200, Response Error
    const output = [
      apiName,
      methodEndpoint,
      description,
      header,
      params,
      queryParams,
      requestBody,
      response200,
      responseErrorStr,
    ].join("\t");

    navigator.clipboard
      .writeText(output)
      .then(() => {
        alert("คัดลอกไปยัง Clipboard สำเร็จ! พร้อมวางใน Excel/Google Sheets");
      })
      .catch((err) => {
        console.error("Failed to copy:", err);
        alert("การคัดลอกล้มเหลว กรุณาลองอีกครั้ง");
      });
  };

  return (
    <div className="space-y-6">
      {/* Preview Section */}
      <div className="space-y-4">
        <div>
          <h3 className="text-sm font-semibold text-slate-600 mb-1">API Name</h3>
          <p className="text-sm text-slate-800 bg-slate-50 p-3 rounded-lg border border-slate-200">
            {apiName || "-"}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-600 mb-1">Method + Endpoint</h3>
          <p className="text-sm text-slate-800 bg-slate-50 p-3 rounded-lg border border-slate-200 font-mono">
            {method} {endpoint}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-600 mb-1">Description</h3>
          <p className="text-sm text-slate-800 bg-slate-50 p-3 rounded-lg border border-slate-200 whitespace-pre-wrap">
            {description || "-"}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-600 mb-1">Headers</h3>
          <p className="text-sm text-slate-800 bg-slate-50 p-3 rounded-lg border border-slate-200 whitespace-pre-wrap">
            {header || "-"}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-600 mb-1">Path Params</h3>
          <p className="text-sm text-slate-800 bg-slate-50 p-3 rounded-lg border border-slate-200 whitespace-pre-wrap">
            {params || "-"}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-600 mb-1">Query Params</h3>
          <p className="text-sm text-slate-800 bg-slate-50 p-3 rounded-lg border border-slate-200 font-mono whitespace-pre-wrap">
            {queryParams || "-"}
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-600 mb-1">Request Body</h3>
          <pre className="text-sm text-slate-800 bg-slate-50 p-3 rounded-lg border border-slate-200 overflow-x-auto">
            {requestBody || "-"}
          </pre>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-600 mb-1">Response 200</h3>
          <pre className="text-sm text-slate-800 bg-slate-50 p-3 rounded-lg border border-slate-200 overflow-x-auto">
            {response200}
          </pre>
        </div>

        <div>
          <h3 className="text-sm font-semibold text-slate-600 mb-1">Response Error</h3>
          <p className="text-sm text-slate-800 bg-slate-50 p-3 rounded-lg border border-slate-200 whitespace-pre-wrap">
            {responseErrors.join("\n") || "-"}
          </p>
        </div>
      </div>

      {/* Copy Button */}
      {/* <button
        onClick={copyToClipboard}
        className="w-full px-6 py-3 text-base font-semibold text-white bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg hover:from-blue-600 hover:to-blue-700 transition-all shadow-md hover:shadow-lg"
      >
        📋 Copy to Clipboard (Excel Format)
      </button> */}

      {/* <p className="text-xs text-slate-500 text-center">
        คลิกเพื่อคัดลอกข้อมูลในรูปแบบที่พร้อมวางลงใน Excel/Google Sheets โดยตรง
      </p> */}
    </div>
  );
}
