import {createContext, useContext, useState, type ReactNode} from "react"

interface Species{
    animalId: number;
    scientificName: String;
    commonName: String;
    iucnStatus: String;
    animalType: String;
    generalInfo: String;
    size: String;
    voice: String;
    diet: String;
    habitat: String;
    breeding: String;
    identifyingFeatures: String;
    similarSpecies: String;
    rangeDesc: String;
    rangeMapFile: String;
}