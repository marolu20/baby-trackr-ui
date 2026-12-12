import { useEffect, useState } from "react";
import { useParams } from "react-router-dom"
import getBaby from "../api/BabyApi";
import EmptyBabyState from "../components/EmptyBabyState.jsx"
import BabyFormModal from "../components/modals/BabyFormModal.jsx"
import BabyProfileLayout from "../layouts/BabyProfileLayout.jsx"
import { Spinner } from "flowbite-react";

function Baby () {
    const { id } = useParams();
    const [ baby, setBaby ] = useState(null);
    const [ hasBaby, setHasBaby ] = useState(true)
    const [ createOpen, setCreateOpen ] = useState(false)

    async function loadBaby() {
        try {
            const data = await getBaby(id)
            setBaby(data);
            setHasBaby(true)
        } catch(error) {
            if (error.status === 404) {
                setBaby(null);
                setHasBaby(false)
            } else {
                console.error(error)
            }
        }
    }

    useEffect(() => {
        loadBaby();
    }, [id]);

    if (!hasBaby) {
        return (
            <>
            <EmptyBabyState
                onCreateClick={()=> setCreateOpen(true)}
            />
            <BabyFormModal
                mode="create"
                open={createOpen}
                onClose={() => setCreateOpen(false)}
                onSaved={loadBaby}
            />
            </>
        );
    }

    if (!baby) {
        return <Spinner aria-label="Loading child profile" />;
    }

    return <BabyProfileLayout
        baby={baby}
        loadBaby={loadBaby}
    />
}

export default Baby;
