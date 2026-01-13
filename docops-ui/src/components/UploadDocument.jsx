export default function UploadDocument({ onUploaded }) {
  const upload = async () => {
    // for now fake it
    const documentId = 101;
    onUploaded(documentId);
  };

  return <button onClick={upload}>Upload Document</button>;
}
