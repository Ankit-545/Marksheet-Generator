import React, { useState } from 'react';

function Digitalsign() {
  const [image, setImage] = useState(null);
  const [extractedImage, setExtractedImage] = useState(null);

  // Function to handle image upload
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result); // Set image for preview
        extractSignature(reader.result); // Extract signature after image load
      };
      reader.readAsDataURL(file); // Read the file as a data URL
    }
  };

  // Function to process the image and extract the signature
  const extractSignature = (imageDataUrl) => {
    const img = new Image();
    img.src = imageDataUrl;
    img.onload = () => {
      // Create a canvas element to draw the image
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      canvas.width = img.width;
      canvas.height = img.height;

      // Draw the image onto the canvas
      ctx.drawImage(img, 0, 0, img.width, img.height);

      // Get image data (pixels)
      const imageData = ctx.getImageData(0, 0, img.width, img.height);
      const data = imageData.data;

      // Process image to isolate signature (basic thresholding)
      for (let i = 0; i < data.length; i += 4) {
        const r = data[i];
        const g = data[i + 1];
        const b = data[i + 2];
        
        // Check if pixel is dark (indicating signature)
        // You can adjust these threshold values as needed
        const isDark = r < 100 && g < 100 && b < 100;

        if (isDark) {
          // If the pixel is part of the signature (dark), keep it
          data[i + 3] = 255; // Make the pixel visible (fully opaque)
        } else {
          // If it's not part of the signature (light), make it transparent
          data[i + 3] = 0; // Make the pixel fully transparent
        }
      }

      // Put the processed image data back to canvas
      ctx.putImageData(imageData, 0, 0);

      // Convert canvas to image data URL
      const extractedDataUrl = canvas.toDataURL('image/png');
      setExtractedImage(extractedDataUrl); // Set the extracted image
    };
  };

  return (
    <div>
      <h1>Upload Your Digital Signature</h1>
      <input type="file" accept="image/*" onChange={handleImageUpload} />
      
      {image && (
        <div>
          <h2>Original Image:</h2>
          <img src={image} alt="Original" style={{ width: '300px', height: 'auto' }} />
        </div>
      )}

      {extractedImage && (
        <div>
          <h2>Extracted Signature (Transparent Background):</h2>
          <img src={extractedImage} alt="Extracted" style={{ width: '300px', height: 'auto' }} />
        </div>
      )}
    </div>
  );
}

export default Digitalsign;
