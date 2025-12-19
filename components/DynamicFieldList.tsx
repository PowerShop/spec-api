import React from "react";

interface Field {
  key: string;
  value: string;
}

interface Props {
  fields: Field[];
  setFields: React.Dispatch<React.SetStateAction<Field[]>>;
}

export default function DynamicFieldList({ fields, setFields }: Props) {
  const addField = () => {
    setFields([...fields, { key: "", value: "" }]);
  };

  const removeField = (index: number) => {
    setFields(fields.filter((_, i) => i !== index));
  };

  const updateField = (index: number, field: "key" | "value", value: string) => {
    const newFields = [...fields];
    newFields[index][field] = value;
    setFields(newFields);
  };

  return (
    <div className="space-y-3">
      {fields.map((field, index) => (
        <div key={index} className="flex gap-2">
          <input
            type="text"
            value={field.key}
            onChange={(e) => updateField(index, "key", e.target.value)}
            placeholder="Key (e.g., username)"
            className="flex-1 px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <input
            type="text"
            value={field.value}
            onChange={(e) => updateField(index, "value", e.target.value)}
            placeholder="Type (e.g., string)"
            className="flex-1 px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <button
            onClick={() => removeField(index)}
            className="px-3 py-2 text-sm font-medium text-white bg-red-500 rounded-lg hover:bg-red-600 transition-colors"
          >
            ลบ
          </button>
        </div>
      ))}
      <button
        onClick={addField}
        className="w-full px-4 py-2 text-sm font-medium text-white bg-blue-500 rounded-lg hover:bg-blue-600 transition-colors"
      >
        + เพิ่มฟิลด์
      </button>
    </div>
  );
}
