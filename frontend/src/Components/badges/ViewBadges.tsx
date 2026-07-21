import {useEffect, useState} from "react";


type Badge={
    id:string;
    name:string;
    description:string;
    dateEarned:string;
    picture: string;
};

export default function ViewBadges() {
    const [badges,setBadges]= useState<Badge[]>([]);
    const [loading,setLoading]= useState<boolean>(true);
    const [error,setError]= useState<string>("");

    useEffect(() => {
        getBadges();
    }, []);

    async function getBadges(){
        setLoading(true);
        setError("");
        try{
            // replace with back end point inside ""
            const fetched=await fetch("");
            if (!fetched.ok){
                throw new Error("Error");
            }
            const data: Badge[]=await fetched.json();
            setBadges(data)
        }catch (e){
            setError("Error. Try again later")
        }finally{
            setLoading(false);
        }
    }
    return(
        <div className="view-badges-page">
            <h1 className="your-badges">
                Your Badges
            </h1>

            {
                !loading && error && (
                    <p className="badge-error">{error}</p>
                )
            }

            {
                !loading && !error &&badges.length==0 && (
                    <p className="badge-status">No badges have been earned</p>
                )
            }

            {
                !loading && !error &&badges.length>0 && (
                    <div className="view-badges-body">
                        {
                            badges.map((badge)=>(
                                <div key={badge.id} className="badge-section">
                                    <img
                                        src={badge.picture}
                                        alt={badge.name}
                                        className="badge-picture"
                                    />
                                    <h3 className="badge-name">
                                        {badge.name}
                                    </h3>
                                    <p className="badge-description">
                                        {badge.description}
                                    </p>
                                    <span className="badge-date">
                                        Earned {badge.dateEarned}
                                    </span>
                                </div>
                            ))
                        }
                    </div>

                )
            }

        </div>
    );
}