const API_BASE_URL = 'https://harf.roshan-ai.ir/api';
const API_TOKEN = import.meta.env.VITE_API_TOKEN;

export const listRequests = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/requests/`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${API_TOKEN}`,
        'Content-Type': 'application/json',
      }
    });

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error('List requests error:', error);
    throw error;
  }
};

/*
export const getMediaImage = async (videoUrl) => {
  try {
    // Encode the video URL to be safely used in the path
    const encodedVideoUrl = encodeURIComponent(videoUrl);
    const response = await fetch(`/media_image/${videoUrl}`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${API_TOKEN}`,
      }
    });

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    
    // Return the image blob or URL
    const blob = await response.blob();
    return URL.createObjectURL(blob);
  } catch (error) {
    console.error('Get media image error:', error);
    throw error;
  }
};*/

/*
export const getRequestDetail = async (requestId) => {
  try {
    const response = await fetch(`/api/requests/${requestId}/`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${API_TOKEN}`,
        'Content-Type': 'application/json',
      }
    });

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error('Get request detail error:', error);
    throw error;
  }
};*/


// Delete 
export const deleteRequest = async (requestId) => {
  try {
    const response = await fetch(`/api/requests/${requestId}/`, {
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${API_TOKEN}`,
        'Content-Type': 'application/json',
      }
    });

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return true;
  } catch (error) {
    console.error('Delete request error:', error);
    throw error;
  }
};

export const transcribeMediaUrls = async (mediaUrls) => {
  try {
    const response = await fetch(`/api/transcribe_files/`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_TOKEN}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ 
        media_urls: mediaUrls 
      })
    });

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.error('Transcribe media URLs error:', error);
    throw error;
  }
};



export const transcribeAudioFile = async (file) => {
  try {
    const formData = new FormData();
    formData.append('audio_file', file);
    
    const response = await fetch(`/api/transcribe_files/`, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${API_TOKEN}`,
      },
      body: formData
    });

    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    
    const data = await response.json();
    console.log('Upload transcription response:', data);
    return data;
  } catch (error) {
    console.error('Upload transcription error:', error);
    throw error;
  }
};







