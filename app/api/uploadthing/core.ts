import{ auth } from "@clerk/nextjs";
import { createUploadthing, type FileRouter } from "uploadthing/next";
import { UploadThingError } from "uploadthing/server";
 
const f = createUploadthing();
 
const handleAuth = () => {
    const { userId } = auth();
    if(!userId) throw new Error("Unauthorized");
    return { userId: userId};
}
 
// FileRouter for app, can contain multiple FileRoutes
export const ourFileRouter = {
 serverImage: f({image: {maxFileSize: "4MB", maxFileCount: 1}})
        //permissions and file types for this FileRoute
        .middleware (() => handleAuth())
        .onUploadComplete(() => {}),
 messageFile: f(["image", "pdf"])
    //permissions and file types for this FileRoute
        .middleware (() => handleAuth())
        .onUploadComplete(() => {})
} satisfies FileRouter;
 
export type OurFileRouter = typeof ourFileRouter;