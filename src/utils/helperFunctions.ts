import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import JSZip from 'jszip'

import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import duration from 'dayjs/plugin/duration';

dayjs.extend(duration);

export function formatDuration(ms: number): string {
  const dur = dayjs.duration(ms * 1000);

  if (dur.asSeconds() < 60) {
    return `${Math.floor(dur.asSeconds())}s`;
  } else if (dur.asMinutes() < 60) {
    return `${Math.floor(dur.asMinutes())}m`;
  } else if (dur.asHours() < 24) {
    return `${Math.floor(dur.asHours())}h`;
  } else {
    return `${Math.floor(dur.asDays())}d`;
  }
}

dayjs.extend(relativeTime);

export function formatRelativeTime(date: string | Date): string {
  return dayjs(date).fromNow(); // e.g., "a few seconds ago", "2 hours ago"
}


export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export const getImageUrl = (key:string) =>  {
  return key ? `${process.env.NEXT_PUBLIC_CLOUDFLARE_URL}/${key}` : null
}

export const zipImages = async (files: File[]) => {
  const zip = new JSZip();

  files.forEach((file, index) => {
    zip.file(file.name || `image-${index}.jpeg`, file);
  });

  const zipBlob = await zip.generateAsync({ type: "blob" });
  const zipFile = new File([zipBlob], "training-images.zip", { type: "application/zip" });

  return zipFile;
};

export const parseAspectRatio = (ratio: string): string | null => {
  if(!ratio) return null
  const [numerator, denominator] = ratio.split(':');
  return `${numerator}/${denominator}`;
};

export const openPreviewImage = (url: string, name: string) => {
  const link = document.createElement('a');
  link.href = url;
  link.download = name;
  link.click();
};

export const downloadFile = async (
  url: string,
  extension: string = 'zip' // Default extension if unknown
): Promise<void> => {
  try {
    console.log("Attempting to fetch:", url); // Debug log
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`Download failed: ${response.statusText}`);
    }

    const blob = await response.blob();

    // Generate filename: GENIQUE_AI_<YYYYMMDD>_<randomStr>.<extension>
    const dateStr = new Date().toISOString().split('T')[0].replace(/-/g, '');
    const randomStr = Math.random().toString(36).substring(2, 10);
    const fileName = `GENIQUE_AI_${dateStr}_${randomStr}.${extension}`;

    // Create link and download
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (error) {
    console.error('Download error:', error); // Improved error handling
    alert('There was an error while trying to download the file.');
  }
};





//   async function downloadImage(imageUrl: string, imageName: string) {
//     try {
//       setIsDownloading(true);
//       const response = await fetch(imageUrl);
//       const blob = await response.blob();
//       saveAs(blob, `${imageName}.png`);
//     } catch {
//     } finally {
//       setIsDownloading(false);
//     }
//   }

// function DownloadBtn({ photo }: Props) {
//   const [isDownloading, setIsDownloading] = useState(false);

//   async function downloadImage(imageUrl: string, imageName: string) {
//     try {
//       setIsDownloading(true);
//       const response = await fetch(imageUrl);
//       const blob = await response.blob();
//       saveAs(blob, `${imageName}.png`);
//     } catch {
//     } finally {
//       setIsDownloading(false);
//     }
//   }

//   return (
//     <button
//       onClick={() => downloadImage(photo.urls.regular, photo.id)}
//       className="bg-black/80  top-5 rounded-full hover:bg-black/50 right-5 absolute p-2 border"
//     >
//       {isDownloading ? (
//         <Loading className="h-6 w-6" />
//       ) : (
//         <TbCloudDownload className="text-xl text-white " />
//       )}
//     </button>
//   );
// }


