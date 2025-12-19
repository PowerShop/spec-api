// Parse query params from endpoint string or params field
export function parseQueryParams(endpoint: string, params: string): string {
  let allParams: string[] = [];

  // Parse from endpoint if it contains ?
  if (endpoint.includes("?")) {
    const queryString = endpoint.split("?")[1];
    if (queryString) {
      const endpointParams = queryString.split("&").map((param) => param.trim());
      allParams = allParams.concat(endpointParams);
    }
  }

  // Parse from params field if it contains ?
  if (params.includes("?")) {
    const queryString = params.split("?")[1];
    if (queryString) {
      const paramsFieldParams = queryString.split("&").map((param) => param.trim());
      allParams = allParams.concat(paramsFieldParams);
    }
  }

  // Return each param on a new line
  return allParams.filter(p => p).join("\n");
}

// Generate Request Body JSON from simple fields and nested groups
export function generateRequestBody(
  simpleFields: Array<{ name: string }>,
  nestedGroups: Array<{ groupName: string; fields: Array<{ name: string }> }>
): string {
  if (simpleFields.length === 0 && nestedGroups.length === 0) return "";

  const body: Record<string, any> = {};

  // Add simple fields
  simpleFields.forEach((field) => {
    if (field.name) {
      body[field.name] = "";
    }
  });

  // Add nested groups
  nestedGroups.forEach((group) => {
    if (group.groupName && group.fields.length > 0) {
      const groupObject: Record<string, string> = {};
      group.fields.forEach((field) => {
        if (field.name) {
          groupObject[field.name] = "";
        }
      });
      body[group.groupName] = [groupObject];
    }
  });

  return JSON.stringify(body, null, 2);
}

// Generate Response 200 JSON based on configuration
export function generateResponse200(config: {
  includeStatusCode: boolean;
  includeServerTime: boolean;
  includeMessage: boolean;
  messageText: string;
  dataFields: Array<{
    groupName: string;
    checked: boolean;
    fields: Array<{ name: string }>;
  }>;
}): string {
  const response: Record<string, any> = {};

  // Add wrapper fields if checked
  if (config.includeStatusCode) {
    response.statusCode = 200;
  }

  if (config.includeServerTime) {
    response.serverTime = "2025-12-19T12:00:00";
  }

  if (config.includeMessage) {
    response.message = config.messageText || "";
  }

  // Check if any groups are checked
  const checkedGroups = config.dataFields.filter(
    (g) => g.checked && g.groupName && g.fields.length > 0
  );

  if (checkedGroups.length > 0) {
    // Build data object with nested arrays
    const dataObject: Record<string, any> = {};

    checkedGroups.forEach((group) => {
      // Create object for this group's fields
      const groupFieldsObject: Record<string, string> = {};
      group.fields.forEach((field) => {
        if (field.name) {
          groupFieldsObject[field.name] = "";
        }
      });
      // Add as array
      dataObject[group.groupName] = [groupFieldsObject];
    });

    response.data = [dataObject];
  }

  return JSON.stringify(response, null, 2);
}
