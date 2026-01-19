export const uploadDocument = async (file, type) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("type", type);

  console.log("Uploading:", type);
};
