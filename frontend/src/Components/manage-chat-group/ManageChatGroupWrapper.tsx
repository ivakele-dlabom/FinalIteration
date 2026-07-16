import React from "react";
import ManageChatGroup from "./ManageChatGroup.tsx";

const ManageChatGroupWrapper: React.FC = () => {
    return (
        <ManageChatGroup
            groupName="Bird Watchers"
            memberCount={45}
            aboutText="A welcoming space for bird experts of all levels to share knowledge inspiration, get guidance and help you ace your weekly quizzes"
            createdBy="Ivakele Dlabom"
            createdOn="31 Jan 2026"
            groupLink="madibazwild/chat/group/birdwatcher/invite"
            onClose={() => console.log("close")}
            onEditName={() => console.log("edit name")}
            onEditAbout={() => console.log("edit about")}
            onChangeAvatar={() => console.log("change avatar")}
            onCopyLink={() => console.log("link copied")}
        />
    );
};

export default ManageChatGroupWrapper;