import {useNavigate, useParams} from "react-router-dom";
import {useEffect, useState} from "react";
import UpdateSighting from "@/Components/update-sighting/UpdateSighting.tsx";

type SightingResponse = {
    sightingID: number;
    species: string;
    listID: number;
    location: string;
    sightingDate: Date;
    pictureURL: File | null;
};

export default function UpdateSightingWrapper(){
    const {sightingId} = useParams<{sightingId: string}>();
    const navigate = useNavigate();
    const[sighting, setSighting] = useState<SightingResponse | null>(null);
    const[loading, setLoading] = useState(true);
    const[error,setError]=useState("");

    useEffect(() => {
        if(!sightingId) return;

        const fetchSighting = async () => {
            try{
                const token = localStorage.getItem("token");
                const response = await fetch(`http://localhost:8080/api/sighting/${sightingId}`,{
                    method: "GET",
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                });

                if(!response.ok){
                    setError("Could not load this sighting.")
                    return;
                }

                const data: SightingResponse = await response.json();
                setSighting(data);}
            catch (err)
            {setError("Could not connect to the server");
            console.error(err);}
            finally {
                {setLoading(false);}
            }
        };

        fetchSighting()
    }, [sightingId]);

    if(loading){
        return <p>Loading sighting...</p>
    }

    if(error || ! sighting)
    {return <p>{error || "Sighting not found"}</p>;}

return(
    <UpdateSighting
        sightingId={sighting.sightingID}
        initialSpecies={sighting.species}
        listId={sighting.listID}
        initialLocation={sighting.location}
        initialDate={sighting.sightingDate}
        pictureURL={sighting.pictureURL}
        onUpdated={() => navigate("/sightings")}
        onDeleted={() => navigate("/sightings")}/>
)
}
