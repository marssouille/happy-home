// src/components/DevisPDF.tsx
import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import { Devis } from "@/lib/priceCalculator";

const styles = StyleSheet.create({
  page: { padding: 40 },
  title: { fontSize: 28, marginBottom: 20, color: "#1A5D1A", fontWeight: "bold" },
  text: { fontSize: 12, marginBottom: 8 },
  total: { fontSize: 20, marginTop: 30, color: "#1A5D1A", fontWeight: "bold" },
});

export function DevisPDF({ devis, total }: { devis: Devis; total: number }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>Devis HAPPY HOME</Text>
        <Text style={styles.text}>Type : {devis.type || "Non défini"}</Text>
        <Text style={styles.text}>Surface : {devis.surface} m²</Text>
        <Text style={styles.text}>
          Isolation : {devis.isolation === "haute" ? "Haute performance" : "Standard"}
        </Text>
        <Text style={styles.total}>Total : {total.toLocaleString()} € HT</Text>
      </Page>
    </Document>
  );
}