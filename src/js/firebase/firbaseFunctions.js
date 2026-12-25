import { chargerFirestore, personnalVoeuxCollection, anciensVoeuxCollection } from "./firebase";
import { voeuxData, voeuxDataConverter } from "./voeuxConverter";

//Ajouter un document
// si le doc existe, mettre à jour
//avec comme docRef l'@ip
async function saveData_ToCollection(collectionName, value, idDoc, convertor) {
    // Set with userInfosConverter
    const { db, doc, setDoc } = await chargerFirestore();
    const ref = doc(db, collectionName, idDoc).withConverter(convertor);
    // await setDoc(doc(db, collectionName, idDoc), value, { merge: true });
    await setDoc(ref, value)
    return true;
}

//-------------------------------------------------------//
// ----------------------VOEUX PART----------------------//
async function getvoeux_existe(collectionRef, idvoeuxDoc) {
    var dataList = [];
    // filtrer where id correspond
    const { db, query, collection, where, getDocs } = await chargerFirestore();
    const q = query(collection(db, collectionRef), where('id', '==', idvoeuxDoc))
    const querySnap = await getDocs(q);

    querySnap.forEach((doc) => {
        dataList.push(doc.data()) 
        console.log("ici1 : ",doc.data());
    });

   
    if (dataList.length > 0) {
        return dataList[0];
    }
    else {
        return null;
    }
}
//get Un voeux

export async function getVoeuxFormOnline(idVoeux) {
    getVoeuxData(idVoeux);
    // getvoeux_existe(personnalVoeuxCollection, idVoeux)
    //     .then(function (value) {
    //         if (value != null) {
    //             console.log(value)
    //             return voeuxDataConverter.fromFirestore(value);
    //         } else {
    //             return null;
    //         }
    //     })
    //     .catch(function () {
    //         return null;
    //     })
}

//Get time for id voeux perso
export function printTime() {
    return   Date.now();
}

// Délai maximum d'attente de l'écriture : au-delà, l'envoi est considéré comme échoué.
const DELAI_MAX_ECRITURE_MS = 15000;

// Retourne l'identifiant si l'écriture a réussi, null sinon (échec ou délai dépassé).
export async function saveVoeux(idVoeux, msgVoeux, prenom, imageIndex) {
    const leVoeux = new voeuxData(idVoeux, prenom, imageIndex, msgVoeux);
    let minuteur;
    const delai = new Promise((_, rejeter) => {
        minuteur = setTimeout(() => rejeter(new Error('delai depasse')), DELAI_MAX_ECRITURE_MS);
    });
    try {
        await Promise.race([
            saveData_ToCollection(personnalVoeuxCollection, leVoeux, idVoeux, voeuxDataConverter),
            delai,
        ]);
        console.log('voeux saved');
        return idVoeux;
    } catch (error) {
        console.error('voeux not saved', error);
        return null;
    } finally {
        clearTimeout(minuteur);
    }
}

export async function getVoeuxData(idVoeux) {
    console.log("id for doc : ",idVoeux)
    const { db, doc, getDoc } = await chargerFirestore();
    let docSnap = await getDoc(doc(db, personnalVoeuxCollection,idVoeux))
    if (!docSnap.exists()) docSnap = await getDoc(doc(db, anciensVoeuxCollection, idVoeux));

    if (docSnap.exists()) {
        console.log('Document  exist')
       // console.log(docSnap.data())
        return voeuxDataConverter.fromFirestore(docSnap);
    } else {
      console.log('Document does not exist')
      return null;
    }
}