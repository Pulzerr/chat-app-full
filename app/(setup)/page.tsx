import { redirect } from "next/navigation";

import { db } from "@/lib/db"
import { initialProfile } from "@/lib/initial-profile";
import { InitialModal } from "@/components/modals/initial-modal";

const SetupPage = async () => {
    const profile = await initialProfile();

    const server = await db.server.findFirst({
        where: {
            members: {
                some: {
                    profileId: profile.id
                }
            }
        }
    });
// search thorugh all servers, find first one with the user in, and load it to general channel
    if(server) {
        return redirect (`/servers/${server.id}`);
    }
//if server found that profile is in, it'll redirect to that server
//if not found, it will redirect to user server creation
        return <InitialModal/>; // server creation, if no server found
}
 
export default SetupPage;