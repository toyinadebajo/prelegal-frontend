export interface NdaFormData {
  party1Name: string;
  party1Company: string;
  party1Address: string;
  party2Name: string;
  party2Company: string;
  party2Address: string;
  effectiveDate: string;
  confidentialityPeriod: string;
  governingLaw: string;
}

export const defaultFormData: NdaFormData = {
  party1Name: "",
  party1Company: "",
  party1Address: "",
  party2Name: "",
  party2Company: "",
  party2Address: "",
  effectiveDate: new Date().toISOString().split("T")[0],
  confidentialityPeriod: "2",
  governingLaw: "England and Wales",
};
