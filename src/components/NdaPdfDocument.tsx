import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from "@react-pdf/renderer";
import { NdaFormData } from "@/lib/types";
import { generateNdaSections, or } from "@/lib/nda-template";

const styles = StyleSheet.create({
  page: {
    padding: 50,
    fontSize: 11,
    fontFamily: "Times-Roman",
    lineHeight: 1.5,
  },
  title: {
    fontSize: 16,
    fontFamily: "Times-Bold",
    textAlign: "center",
    marginBottom: 4,
  },
  hr: {
    borderBottomWidth: 1,
    borderBottomColor: "#999",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 12,
    fontFamily: "Times-Bold",
    marginTop: 14,
    marginBottom: 4,
  },
  paragraph: {
    marginBottom: 8,
    textAlign: "justify",
  },
  signaturesContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 24,
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: "#ccc",
  },
  signatureBlock: {
    width: "45%",
  },
  signatureLabel: {
    fontFamily: "Times-Bold",
    marginBottom: 12,
  },
  signatureLine: {
    borderBottomWidth: 1,
    borderBottomColor: "#666",
    width: 180,
    marginBottom: 4,
    paddingBottom: 2,
  },
  signatureText: {
    fontSize: 10,
    marginBottom: 6,
    color: "#333",
  },
});

export default function NdaPdfDocument({ data }: { data: NdaFormData }) {
  const sections = generateNdaSections(data);

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>MUTUAL NON-DISCLOSURE AGREEMENT</Text>
        <View style={styles.hr} />

        {sections.map((section, i) => (
          <View key={i} wrap={false}>
            {section.title && (
              <Text style={styles.sectionTitle}>{section.title}</Text>
            )}
            <Text style={styles.paragraph}>{section.content}</Text>
          </View>
        ))}

        <View style={styles.signaturesContainer}>
          <View style={styles.signatureBlock}>
            <Text style={styles.signatureLabel}>Party A</Text>
            <View style={styles.signatureLine} />
            <Text style={styles.signatureText}>Signature</Text>
            <Text style={styles.signatureText}>
              Name: {or(data.party1Name, "[PARTY 1 NAME]")}
            </Text>
            <Text style={styles.signatureText}>Title: ____________________</Text>
            <Text style={styles.signatureText}>
              Company: {or(data.party1Company, "[PARTY 1 COMPANY]")}
            </Text>
            <Text style={styles.signatureText}>Date: ____________________</Text>
          </View>
          <View style={styles.signatureBlock}>
            <Text style={styles.signatureLabel}>Party B</Text>
            <View style={styles.signatureLine} />
            <Text style={styles.signatureText}>Signature</Text>
            <Text style={styles.signatureText}>
              Name: {or(data.party2Name, "[PARTY 2 NAME]")}
            </Text>
            <Text style={styles.signatureText}>Title: ____________________</Text>
            <Text style={styles.signatureText}>
              Company: {or(data.party2Company, "[PARTY 2 COMPANY]")}
            </Text>
            <Text style={styles.signatureText}>Date: ____________________</Text>
          </View>
        </View>
      </Page>
    </Document>
  );
}
