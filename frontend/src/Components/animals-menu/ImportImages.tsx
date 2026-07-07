
const importImages = async () =>{
    const imageModules = import.meta.glob("../../assets/AnimalsGeneral/*.{png,jpe?g,svg,gif}", {eager: true});

    // @ts-ignore
    return Object.fromEntries(Object.entries(imageModules).map(([path,mod]) => [path.split("/").pop(),mod.default])
    );
};

export default importImages;