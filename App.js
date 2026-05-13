import React, { useState } from 'react';
import { 
  StyleSheet, 
  Text, 
  View, 
  TextInput, 
  TouchableOpacity, 
  FlatList, 
  SafeAreaView 
} from 'react-native';

export default function App() {
  // Menggunakan array object untuk menyimpan data sesuai Clue Logika State
  // Screenshot 2026-05-13 114412.png
  const [transaksi, setTransaksi] = useState([
    { id: '1', ket: 'Uang Saku', nominal: 100000, tipe: 'masuk' },
    { id: '2', ket: 'Beli Cilok', nominal: 10000, tipe: 'keluar' },
  ]);
  
  const [deskripsi, setDeskripsi] = useState('');
  const [nominal, setNominal] = useState('');

  // Menghitung total saldo: Masuk tambah, Keluar kurang
  // Screenshot 2026-05-13 114412.png
  const totalSaldo = transaksi.reduce((total, item) => {
    return item.tipe === 'masuk' ? total + item.nominal : total - item.nominal;
  }, 0);

  const handleTambahTransaksi = (tipe) => {
    if (!deskripsi || !nominal) return;

    const dataBaru = {
      id: Date.now().toString(),
      ket: deskripsi,
      nominal: parseInt(nominal),
      tipe: tipe,
    };

    setTransaksi([dataBaru, ...transaksi]);
    setDeskripsi('');
    setNominal('');
  };

  return (
    <SafeAreaView style={styles.container}>
      {/* Header Saldo Screenshot 2026-05-13 114359.png */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>TOTAL SALDO</Text>
        <Text style={styles.saldoText}>Rp {totalSaldo.toLocaleString()}</Text>
      </View>

      {/* Form Input Transaksi Screenshot 2026-05-13 114359.png */}
      <View style={styles.form}>
        <TextInput 
          style={styles.input} 
          placeholder="Deskripsi (Contoh: Beli Makan)" 
          value={deskripsi}
          onChangeText={setDeskripsi}
        />
        <TextInput 
          style={styles.input} 
          placeholder="Nominal (Contoh: 50000)" 
          keyboardType="numeric"
          value={nominal}
          onChangeText={setNominal}
        />
        <View style={styles.buttonContainer}>
          <TouchableOpacity 
            style={[styles.button, styles.btnMasuk]} 
            onPress={() => handleTambahTransaksi('masuk')}
          >
            <Text style={styles.btnText}>Pemasukan</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            style={[styles.button, styles.btnKeluar]} 
            onPress={() => handleTambahTransaksi('keluar')}
          >
            <Text style={styles.btnText}>Pengeluaran</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* List History menggunakan FlatList Screenshot 2026-05-13 114359.png */}
      <View style={styles.historySection}>
        <Text style={styles.historyTitle}>Riwayat Transaksi</Text>
        <FlatList
          data={transaksi}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.item}>
              <Text style={styles.itemKet}>{item.ket}</Text>
              {/* Styling & Logika Warna Screenshot 2026-05-13 114359.png */}
              <Text style={[
                styles.itemNominal, 
                { color: item.tipe === 'masuk' ? 'green' : 'red' }
              ]}>
                {item.tipe === 'masuk' ? '+' : '-'} Rp {item.nominal.toLocaleString()}
              </Text>
            </View>
          )}
        />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#f9f9f9' },
  header: { backgroundColor: '#1a508b', padding: 40, alignItems: 'center' },
  headerTitle: { color: '#fff', fontSize: 16 },
  saldoText: { color: '#fff', fontSize: 32, fontWeight: 'bold' },
  form: { padding: 20 },
  input: { backgroundColor: '#fff', padding: 15, borderRadius: 8, marginBottom: 10, borderWidth: 1, borderColor: '#eee' },
  buttonContainer: { flexDirection: 'row', justifyContent: 'space-between' },
  button: { flex: 0.48, padding: 15, borderRadius: 8, alignItems: 'center' },
  btnMasuk: { backgroundColor: 'green' },
  btnKeluar: { backgroundColor: 'red' },
  btnText: { color: '#fff', fontWeight: 'bold' },
  historySection: { flex: 1, padding: 20 },
  historyTitle: { fontSize: 18, fontWeight: 'bold', marginBottom: 15 },
  item: { backgroundColor: '#fff', padding: 15, borderRadius: 8, flexDirection: 'row', justifyContent: 'space-between', marginBottom: 10 },
  itemKet: { fontSize: 16 },
  itemNominal: { fontSize: 16, fontWeight: 'bold' }
});