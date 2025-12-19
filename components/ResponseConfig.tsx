import React from "react";
import DynamicFieldList from "./DynamicFieldList";

interface DataFieldGroup {
  groupName: string;
  checked: boolean;
  fields: Array<{ name: string }>;
}

interface Props {
  includeStatusCode: boolean;
  setIncludeStatusCode: React.Dispatch<React.SetStateAction<boolean>>;
  includeServerTime: boolean;
  setIncludeServerTime: React.Dispatch<React.SetStateAction<boolean>>;
  includeMessage: boolean;
  setIncludeMessage: React.Dispatch<React.SetStateAction<boolean>>;
  messageText: string;
  setMessageText: React.Dispatch<React.SetStateAction<string>>;
  dataFields: DataFieldGroup[];
  setDataFields: React.Dispatch<React.SetStateAction<DataFieldGroup[]>>;
}

export default function ResponseConfig({
  includeStatusCode,
  setIncludeStatusCode,
  includeServerTime,
  setIncludeServerTime,
  includeMessage,
  setIncludeMessage,
  messageText,
  setMessageText,
  dataFields,
  setDataFields,
}: Props) {
  const addDataFieldGroup = () => {
    setDataFields([
      ...dataFields,
      { groupName: "", checked: true, fields: [] },
    ]);
  };

  const removeDataFieldGroup = (index: number) => {
    setDataFields(dataFields.filter((_, i) => i !== index));
  };

  const updateGroupName = (index: number, name: string) => {
    const newFields = [...dataFields];
    newFields[index].groupName = name;
    setDataFields(newFields);
  };

  const toggleGroupChecked = (index: number) => {
    const newFields = [...dataFields];
    newFields[index].checked = !newFields[index].checked;
    setDataFields(newFields);
  };

  const addFieldToGroup = (groupIndex: number) => {
    const newFields = [...dataFields];
    newFields[groupIndex].fields.push({ name: "" });
    setDataFields(newFields);
  };

  const removeFieldFromGroup = (groupIndex: number, fieldIndex: number) => {
    const newFields = [...dataFields];
    newFields[groupIndex].fields = newFields[groupIndex].fields.filter(
      (_, i) => i !== fieldIndex
    );
    setDataFields(newFields);
  };

  const updateFieldName = (
    groupIndex: number,
    fieldIndex: number,
    name: string
  ) => {
    const newFields = [...dataFields];
    newFields[groupIndex].fields[fieldIndex].name = name;
    setDataFields(newFields);
  };

  return (
    <div className="border border-slate-300 rounded-lg p-4 space-y-4">
      {/* Default Wrapper Fields */}
      <div>
        <h4 className="text-sm font-medium text-slate-700 mb-2">Default Wrapper Fields</h4>
        <div className="space-y-2">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={includeStatusCode}
              onChange={(e) => setIncludeStatusCode(e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
            />
            <span className="text-sm text-slate-700">statusCode</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={includeServerTime}
              onChange={(e) => setIncludeServerTime(e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
            />
            <span className="text-sm text-slate-700">serverTime</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input
              type="checkbox"
              checked={includeMessage}
              onChange={(e) => setIncludeMessage(e.target.checked)}
              className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
            />
            <span className="text-sm text-slate-700">message</span>
          </label>
        </div>
      </div>

      {/* Message Text */}
      {includeMessage && (
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Message Text
          </label>
          <input
            type="text"
            value={messageText}
            onChange={(e) => setMessageText(e.target.value)}
            className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="e.g., Create Success, Update Success"
          />
        </div>
      )}

      {/* Data Fields */}
      <div>
        <h4 className="text-sm font-medium text-slate-700 mb-2">
          Response Data Fields (Related Table)
        </h4>
        <div className="space-y-3">
          {dataFields.map((group, groupIndex) => (
            <div
              key={groupIndex}
              className="border border-slate-300 rounded-lg p-3 bg-slate-50"
            >
              {/* Group Header */}
              <div className="flex gap-2 items-center mb-2">
                <input
                  type="checkbox"
                  checked={group.checked}
                  onChange={() => toggleGroupChecked(groupIndex)}
                  className="w-4 h-4 text-blue-600 rounded focus:ring-2 focus:ring-blue-500"
                />
                <input
                  type="text"
                  value={group.groupName}
                  onChange={(e) => updateGroupName(groupIndex, e.target.value)}
                  placeholder="Group name (e.g., images, attachment)"
                  className="flex-1 px-3 py-2 text-sm font-medium border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  onClick={() => removeDataFieldGroup(groupIndex)}
                  className="px-3 py-2 text-sm font-medium text-white bg-red-500 rounded-lg hover:bg-red-600 transition-colors"
                >
                  ลบกลุ่ม
                </button>
              </div>

              {/* Fields in Group */}
              <div className="ml-6 space-y-2">
                {group.fields.map((field, fieldIndex) => (
                  <div key={fieldIndex} className="flex gap-2 items-center">
                    <input
                      type="text"
                      value={field.name}
                      onChange={(e) =>
                        updateFieldName(groupIndex, fieldIndex, e.target.value)
                      }
                      placeholder="Field name (e.g., img.file_path, att.ref_table)"
                      className="flex-1 px-2 py-1.5 text-sm border border-slate-300 rounded focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <button
                      onClick={() => removeFieldFromGroup(groupIndex, fieldIndex)}
                      className="px-2 py-1.5 text-xs font-medium text-white bg-red-400 rounded hover:bg-red-500 transition-colors"
                    >
                      ×
                    </button>
                  </div>
                ))}
                <button
                  onClick={() => addFieldToGroup(groupIndex)}
                  className="w-full px-2 py-1.5 text-xs font-medium text-blue-600 bg-white border border-blue-300 rounded hover:bg-blue-50 transition-colors"
                >
                  + เพิ่มฟิลด์
                </button>
              </div>
            </div>
          ))}
          <button
            onClick={addDataFieldGroup}
            className="w-full px-3 py-2 text-sm font-medium text-white bg-green-500 rounded-lg hover:bg-green-600 transition-colors"
          >
            + เพิ่มกลุ่มใหม่ (images, attachment, etc.)
          </button>
        </div>
      </div>
    </div>
  );
}
