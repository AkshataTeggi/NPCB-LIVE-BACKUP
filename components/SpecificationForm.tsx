// "use client";

// import { useEffect, useState } from "react";
// import { useForm } from "react-hook-form";
// import axios from "axios";

// interface Specification {
//   id: string;
//   name: string;
//   slug: string;
//   valueType: "TEXT" | "CHECKBOX" | "NUMBER"; // Added checkbox and number
//   isRequired: boolean;
// }

// export default function SpecificationForm() {
//   const { register, handleSubmit, setValue, watch } = useForm();
//   const [specifications, setSpecifications] = useState<Specification[]>([]);
//   const [selectedSpecs, setSelectedSpecs] = useState<Specification[]>([]);

//   // Fetch specifications on mount
//   useEffect(() => {
//     axios.get("/specifications").then((response) => {
//       if (response.data.status === "success") {
//         setSpecifications(response.data.data);
//       }
//     });
//   }, []);

//   // Handle specification selection
//   const handleSpecSelect = (specId: string) => {
//     const spec = specifications.find((s) => s.id === specId);
//     if (spec && !selectedSpecs.some((s) => s.id === spec.id)) {
//       setSelectedSpecs((prev) => [...prev, spec]);
//     }
//   };

//   // Form submission
//   const onSubmit = (data: any) => {
//     console.log("Form Data:", data);
//   };

//   return (
//     <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//       {/* Specification Dropdown */}
//       <label className="block font-semibold">Select Specification</label>
//       <select
//         onChange={(e) => handleSpecSelect(e.target.value)}
//         className="border p-2 rounded w-full"
//       >
//         <option value="">-- Select --</option>
//         {specifications.map((spec) => (
//           <option key={spec.id} value={spec.id}>
//             {spec.name} ({spec.valueType.toLowerCase()}) {/* Show type */}
//           </option>
//         ))}
//       </select>

//       {/* Dynamically Generated Fields */}
//       {selectedSpecs.map((spec) => (
//         <div key={spec.id} className="space-y-2">
//           <label className="block font-medium">
//             {spec.name} ({spec.valueType.toLowerCase()}){" "}
//             {spec.isRequired && <span className="text-red-500">*</span>}
//           </label>

//           {spec.valueType === "TEXT" && (
//             <input
//               type="text"
//               {...register(spec.slug, { required: spec.isRequired })}
//               className="border p-2 rounded w-full"
//             />
//           )}

//           {spec.valueType === "NUMBER" && (
//             <input
//               type="number"
//               {...register(spec.slug, { required: spec.isRequired })}
//               className="border p-2 rounded w-full"
//             />
//           )}

//           {spec.valueType === "CHECKBOX" && (
//             <input
//               type="checkbox"
//               {...register(spec.slug)}
//               className="h-5 w-5"
//             />
//           )}
//         </div>
//       ))}

//       <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
//         Submit
//       </button>
//     </form>
//   );
// }
