import { NdaFormData } from "./types";

function formatDate(dateStr: string): string {
  if (!dateStr) return "[DATE]";
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function or(value: string, placeholder: string): string {
  return value.trim() || placeholder;
}

export interface NdaSection {
  title?: string;
  content: string;
}

export function generateNdaSections(data: NdaFormData): NdaSection[] {
  const p1Name = or(data.party1Name, "[PARTY 1 NAME]");
  const p1Company = or(data.party1Company, "[PARTY 1 COMPANY]");
  const p1Address = or(data.party1Address, "[PARTY 1 ADDRESS]");
  const p2Name = or(data.party2Name, "[PARTY 2 NAME]");
  const p2Company = or(data.party2Company, "[PARTY 2 COMPANY]");
  const p2Address = or(data.party2Address, "[PARTY 2 ADDRESS]");
  const date = formatDate(data.effectiveDate);
  const period = or(data.confidentialityPeriod, "2");
  const periodLabel = period === "1" ? "1 year" : `${period} years`;
  const law = or(data.governingLaw, "[GOVERNING LAW]");

  return [
    {
      content: `This Mutual Non-Disclosure Agreement ("Agreement") is entered into as of ${date} (the "Effective Date") by and between:`,
    },
    {
      content: `${p1Name}, on behalf of ${p1Company}, with a principal address at ${p1Address} ("Party A");`,
    },
    {
      content: `and`,
    },
    {
      content: `${p2Name}, on behalf of ${p2Company}, with a principal address at ${p2Address} ("Party B").`,
    },
    {
      content: `Party A and Party B are each referred to herein as a "Party" and collectively as the "Parties".`,
    },
    {
      title: "1. Purpose",
      content: `The Parties wish to explore a potential business relationship (the "Purpose"). In connection with the Purpose, each Party may disclose to the other certain confidential and proprietary information. The Parties agree to protect the confidentiality of such information in accordance with the terms of this Agreement.`,
    },
    {
      title: "2. Definition of Confidential Information",
      content: `"Confidential Information" means any and all non-public information, in any form or medium, whether written, oral, electronic, or visual, disclosed by either Party (the "Disclosing Party") to the other Party (the "Receiving Party"), including but not limited to: trade secrets, business plans, financial information, customer lists, technical data, product designs, software, marketing strategies, and any other information that is designated as confidential or that reasonably should be understood to be confidential given the nature of the information and the circumstances of disclosure.`,
    },
    {
      title: "3. Obligations of the Receiving Party",
      content: `The Receiving Party agrees to: (a) hold the Confidential Information in strict confidence; (b) not disclose the Confidential Information to any third party without the prior written consent of the Disclosing Party; (c) use the Confidential Information solely for the Purpose; (d) protect the Confidential Information using the same degree of care it uses to protect its own confidential information, but in no event less than reasonable care; and (e) limit access to the Confidential Information to those of its employees, agents, or advisors who need to know such information for the Purpose and who are bound by confidentiality obligations no less restrictive than those set forth herein.`,
    },
    {
      title: "4. Exclusions from Confidential Information",
      content: `Confidential Information does not include information that: (a) is or becomes publicly available through no fault of the Receiving Party; (b) was already in the Receiving Party's possession without restriction before disclosure by the Disclosing Party; (c) is independently developed by the Receiving Party without use of or reference to the Confidential Information; or (d) is rightfully received from a third party without restriction on disclosure.`,
    },
    {
      title: "5. Required Disclosure",
      content: `If the Receiving Party is required by law, regulation, or court order to disclose any Confidential Information, it shall, to the extent legally permitted, provide the Disclosing Party with prompt written notice of such requirement so that the Disclosing Party may seek a protective order or other appropriate remedy.`,
    },
    {
      title: "6. Term and Termination",
      content: `This Agreement shall remain in effect for a period of ${periodLabel} from the Effective Date, unless earlier terminated by either Party upon thirty (30) days' written notice to the other Party. The obligations of confidentiality shall survive termination of this Agreement for a period of ${periodLabel} from the date of disclosure of the applicable Confidential Information.`,
    },
    {
      title: "7. Return of Materials",
      content: `Upon termination of this Agreement or upon request of the Disclosing Party, the Receiving Party shall promptly return or destroy all copies of the Confidential Information in its possession or control, and shall certify in writing that it has done so.`,
    },
    {
      title: "8. No Licence or Warranty",
      content: `Nothing in this Agreement grants either Party any licence or rights in or to the Confidential Information of the other Party, except as expressly set forth herein. All Confidential Information is provided "as is" without warranty of any kind.`,
    },
    {
      title: "9. Remedies",
      content: `Each Party acknowledges that a breach of this Agreement may cause irreparable harm to the other Party for which monetary damages would be an inadequate remedy. Accordingly, either Party may seek equitable relief, including injunction and specific performance, in addition to any other remedies available at law or in equity.`,
    },
    {
      title: "10. Governing Law",
      content: `This Agreement shall be governed by and construed in accordance with the laws of ${law}, without regard to its conflict of laws principles.`,
    },
    {
      title: "11. Entire Agreement",
      content: `This Agreement constitutes the entire agreement between the Parties with respect to the subject matter hereof and supersedes all prior and contemporaneous agreements, understandings, negotiations, and discussions, whether oral or written.`,
    },
    {
      title: "12. Signatures",
      content: `IN WITNESS WHEREOF, the Parties have executed this Agreement as of the Effective Date.`,
    },
  ];
}
