// import axios from 'axios';

// const API_BASE_URL = 'https://server.networkpcb.com';

// export interface FileUploadResponse {
//     url: string;
//     filename: string;
// }

// export interface RFQSubmissionResponse {
//     id: string;
//     status: string;
// }
// export const uploadFile = async (file: File): Promise<FileUploadResponse> => {
//     try {
//         const formData: any = new FormData();
//         formData.append('file', file);
//         formData.append('test', 'test');
   
        
//         // Log each key-value pair in FormData
//         console.log('Logging FormData contents:');
//         for (const [key, value] of formData.entries()) {
//             console.log(`${key}:`, value);
//         }
//         const response = await axios.post<FileUploadResponse>(
//             `${API_BASE_URL}/upload`,
//             formData,
//             {
//                 headers: {
//                     'Content-Type': 'multipart/form-data',
//                 },
//                 onUploadProgress: (progressEvent) => {
//                     const progress = Math.round((progressEvent.loaded * 100) / progressEvent.total!);
//                     console.log(`Upload Progress: ${progress}%`);
//                 },
//             }
//         );

//         console.log('File upload response:', response.data);
//         return response.data;
//     } catch (error) {
//         console.error('Error uploading file:', error);
//         throw error;
//     }
// };
// /**
//  * Submits RFQ data to the server.
//  * @param rfqData - The RFQ data to be submitted.
//  * @returns A promise that resolves to the RFQ submission response.
//  */
// export const submitRFQ = async (rfqData: any): Promise<RFQSubmissionResponse> => {
//     try {
//         // Send the POST request with RFQ data
//         const response = await axios.post<RFQSubmissionResponse>(
//             `${API_BASE_URL}/rfq/public`,
//             rfqData
//         );

//         console.log('RFQ submission response:', response.data);
//         return response.data;
//     } catch (error) {
//         console.error('Error submitting RFQ:', error);
//         throw error;
//     }
// };

















import axios from 'axios';

const API_BASE_URL = 'https://server.networkpcb.com';

export interface FileUploadResponse {
    url: string;
    filename: string;
}

export interface RFQSubmissionResponse {
    id: string;
    status: string;
}

export const uploadFile = async (file: File): Promise<FileUploadResponse> => {
    try {
        const formData: any = new FormData();
        formData.append('file', file);
        formData.append('test', 'test');

        // Log each key-value pair in FormData
        console.log('Logging FormData contents:');
        for (const [key, value] of formData.entries()) {
            console.log(`${key}:`, value);
        }

        const response = await axios.post<FileUploadResponse>(
            `${API_BASE_URL}/upload`,
            formData,
            {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
                // Cast the onUploadProgress to an appropriate type
                onUploadProgress: (progressEvent: ProgressEvent) => {
                    const progress = Math.round((progressEvent.loaded * 100) / (progressEvent.total || 1));
                    console.log(`Upload Progress: ${progress}%`);
                },
            } as any // Cast this object to 'any' to avoid type conflict with AxiosRequestConfig
        );

        console.log('File upload response:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error uploading file:', error);
        throw error;
    }
};

/**
 * Submits RFQ data to the server.
 * @param rfqData - The RFQ data to be submitted.
 * @returns A promise that resolves to the RFQ submission response.
 */
export const submitRFQ = async (rfqData: any): Promise<RFQSubmissionResponse> => {
    try {
        // Send the POST request with RFQ data
        const response = await axios.post<RFQSubmissionResponse>(
            `${API_BASE_URL}/rfq/public`,
            rfqData
        );

        console.log('RFQ submission response:', response.data);
        return response.data;
    } catch (error) {
        console.error('Error submitting RFQ:', error);
        throw error;
    }
};
