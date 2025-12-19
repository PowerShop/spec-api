import React from "react";

interface SimpleField {
  name: string;
}

interface NestedGroup {
  groupName: string;
  fields: Array<{ name: string }>;
}

interface Props {
  simpleFields: SimpleField[];
  setSimpleFields: React.Dispatch<React.SetStateAction<SimpleField[]>>;
  nestedGroups: NestedGroup[];
  setNestedGroups: React.Dispatch<React.SetStateAction<NestedGroup[]>>;
}

export default function RequestBodyConfig({
  simpleFields,
  setSimpleFields,
  nestedGroups,
  setNestedGroups,
}: Props) {
  // Simple Fields Management
  const addSimpleField = () => {
    setSimpleFields([...simpleFields, { name: "" }]);
  };

  const removeSimpleField = (index: number) => {
    setSimpleFields(simpleFields.filter((_, i) => i !== index));
  };

  const updateSimpleFieldName = (index: number, name: string) => {
    const newFields = [...simpleFields];
    newFields[index].name = name;
    setSimpleFields(newFields);
  };

  // Nested Groups Management
  const addNestedGroup = () => {
    setNestedGroups([...nestedGroups, { groupName: "", fields: [] }]);
  };

  const removeNestedGroup = (index: number) => {
    setNestedGroups(nestedGroups.filter((_, i) => i !== index));
  };

  const updateGroupName = (index: number, name: string) => {
    const newGroups = [...nestedGroups];
    newGroups[index].groupName = name;
    setNestedGroups(newGroups);
  };

  const addFieldToGroup = (groupIndex: number) => {
    const newGroups = [...nestedGroups];
    newGroups[groupIndex].fields.push({ name: "" });
    setNestedGroups(newGroups);
  };

  const removeFieldFromGroup = (groupIndex: number, fieldIndex: number) => {
    const newGroups = [...nestedGroups];
    newGroups[groupIndex].fields = newGroups[groupIndex].fields.filter(
      (_, i) => i !== fieldIndex
    );
    setNestedGroups(newGroups);
  };

  const updateFieldName = (
    groupIndex: number,
    fieldIndex: number,
    name: string
  ) => {
    const newGroups = [...nestedGroups];
    newGroups[groupIndex].fields[fieldIndex].name = name;
    setNestedGroups(newGroups);
  };

  return (
    <div className="border border-slate-300 rounded-lg p-4 space-y-4">
      {/* Simple Fields Section */}
      <div>
        <h4 className="text-sm font-medium text-slate-700 mb-2">
          Simple Fields (ไม่มีกลุ่ม)
        </h4>
        <div className="space-y-2">
          {simpleFields.map((field, index) => (
            <div key={index} className="flex gap-2 items-center">
              <input
                type="text"
                value={field.name}
                onChange={(e) => updateSimpleFieldName(index, e.target.value)}
                placeholder="Field name (e.g., g.gallery_id, g.title)"
                className="flex-1 px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                onClick={() => removeSimpleField(index)}
                className="px-3 py-2 text-sm font-medium text-white bg-red-500 rounded-lg hover:bg-red-600 transition-colors"
              >
                ลบ
              </button>
            </div>
          ))}
          <button
            onClick={addSimpleField}
            className="w-full px-3 py-2 text-sm font-medium text-white bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors"
          >
            + เพิ่ม Simple Field
          </button>
        </div>
      </div>

      {/* Nested Groups Section */}
      <div>
        <h4 className="text-sm font-medium text-slate-700 mb-2">
          Nested Groups (กลุ่มที่มี Array)
        </h4>
        <div className="space-y-3">
          {nestedGroups.map((group, groupIndex) => (
            <div
              key={groupIndex}
              className="border border-slate-300 rounded-lg p-3 bg-slate-50"
            >
              {/* Group Header */}
              <div className="flex gap-2 items-center mb-2">
                <input
                  type="text"
                  value={group.groupName}
                  onChange={(e) => updateGroupName(groupIndex, e.target.value)}
                  placeholder="Group name (e.g., media, images)"
                  className="flex-1 px-3 py-2 text-sm font-medium border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                  onClick={() => removeNestedGroup(groupIndex)}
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
                      placeholder="Field name (e.g., med.media_type, med.file_path)"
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
            onClick={addNestedGroup}
            className="w-full px-3 py-2 text-sm font-medium text-white bg-green-500 rounded-lg hover:bg-green-600 transition-colors"
          >
            + เพิ่มกลุ่ม Nested (media, images, etc.)
          </button>
        </div>
      </div>
    </div>
  );
}
