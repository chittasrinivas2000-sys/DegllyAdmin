import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import { CKEditor } from "@ckeditor/ckeditor5-react";
import { Controller, RegisterOptions } from "react-hook-form";
import { Box, FormErrorMessage } from "@chakra-ui/react";
import BText from "../typography/BodyText";

interface CustomCKEditorProps {
  name: string;
  control: any;
  defaultValue?: string;
  label?: string;
  rules?: RegisterOptions;
  maxChar?: number;
}

const CustomCKEditor = ({
  name,
  control,
  defaultValue = "",
  label,
  rules,
  maxChar = 500,
}: CustomCKEditorProps) => {
  return (
    <Box>
      {label && <BText>{label}</BText>}
      <Controller
        name={name}
        control={control}
        defaultValue={defaultValue}
        rules={{
          ...rules,
          validate: (value) =>
            maxChar && value?.replace(/<[^>]+>/g, "")?.length > maxChar
              ? `Maximum character limit of ${maxChar} exceeded`
              : true,
        }}
        render={({ field: { onChange, value }, fieldState: { error } }) => (
          <>
            <CKEditor
              editor={ClassicEditor}
              // data={isEditMode && value ? decodeHtml(value) : ""}
              data={value}
              onChange={(_event, editor) => {
                const data = editor.getData();
                onChange(data);
              }}
              onReady={(editor) => {
                if (value) {
                  editor.setData(value);
                }
              }}
            />
            {error && (
              <FormErrorMessage color="custom.primary" fontSize="14px">
                {error.message}
              </FormErrorMessage>
            )}
          </>
        )}
      />
    </Box>
  );
};

export default CustomCKEditor;

// import React, { useState, useEffect } from "react";
// import { Controller, RegisterOptions } from "react-hook-form";
// import ReactQuill from "react-quill";
// import "react-quill/dist/quill.snow.css"; // import styles

// interface CustomCKEditorProps {
//   name: string;
//   control: any;
//   defaultValue?: string;
//   label?: string;
//   rules?: RegisterOptions;
// }

// const CustomCKEditor = ({
//   name,
//   control,
//   defaultValue = "",
//   label,
//   rules,
// }: CustomCKEditorProps) => {
//   const [editorValue, setEditorValue] = useState(defaultValue);

//   useEffect(() => {
//     setEditorValue(defaultValue);
//   }, [defaultValue]);

//   const handleChange = (value: string) => {
//     setEditorValue(value);
//   };

//   return (
//     <div>
//       <Controller
//         name={name}
//         control={control}
//         defaultValue={defaultValue}
//         rules={rules}
//         render={({ field: { onChange, value }, fieldState: { error } }) => (
//           <>
//             <ReactQuill
//               value={value || editorValue}
//               onChange={(newValue) => {
//                 onChange(newValue);
//                 handleChange(newValue);
//               }}
//             />
//             {error && (
//               <div style={{ color: "red", fontSize: "14px" }}>
//                 {error.message}
//               </div>
//             )}
//           </>
//         )}
//       />
//     </div>
//   );
// };

// export default CustomCKEditor;
