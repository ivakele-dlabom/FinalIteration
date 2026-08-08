package com.FinalIteration.Backend.Model;

//Entry info for a given user
public class LifeListEntry {

   public LifeListEntry(int entryNum, String entryName, String numObservations) {
    this.entryNum = entryNum;
    this.entryName = entryName;
    this.numObservations = numObservations;
   }

   int entryNum;
   String entryName;
   String numObservations;
}
