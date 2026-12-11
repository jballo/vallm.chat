import { auth, currentUser } from "@clerk/nextjs/server";
import { createUploadthing, type FileRouter } from "uploadthing/next";

const f = createUploadthing();

const fileLimit = { maxFileSize: "4MB", maxFileCount: 1 } as const;

const requireUser = async () => {
  await auth.protect();
  const user = await currentUser();
  return { userId: user?.id };
};

const logUpload = async ({
  metadata,
  file,
}: {
  metadata: { userId: string | undefined };
  file: { ufsUrl: string };
}) => {
  console.log("Upload complete for userId:", metadata.userId);
  console.log("file url", file.ufsUrl);
  return { uploadedBy: metadata.userId };
};

export const ourFileRouter = {
  imageUploader: f({ image: fileLimit })
    .middleware(requireUser)
    .onUploadComplete(logUpload),
  imagePdfUploader: f({ image: fileLimit, pdf: fileLimit })
    .middleware(requireUser)
    .onUploadComplete(logUpload),
} satisfies FileRouter;

export type OurFileRouter = typeof ourFileRouter;
