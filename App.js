import React, { useState, useRef } from 'react';
import { 
  View, 
  Text, 
  Image, 
  TouchableOpacity, 
  ScrollView, 
  StyleSheet,
  Modal,
  Alert,
  Linking,
  PanResponder,
  Animated,
  Dimensions
} from 'react-native';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

// Componente Image con gestione errori
const SafeImage = ({ source, style, resizeMode }) => {
  const [hasError, setHasError] = useState(false);
  
  if (hasError) {
    return <View style={[style, { backgroundColor: '#f0f0f0' }]} />;
  }
  
  return (
    <Image
      source={source}
      style={style}
      resizeMode={resizeMode}
      onError={() => setHasError(true)}
    />
  );
};

export default function OverlabApp() {
  const [lastraSelezionata, setLastraSelezionata] = useState(null);
  const [tipoLavorazione, setTipoLavorazione] = useState(null);
  const [mascheraSelezionata, setMascheraSelezionata] = useState(null);
  const [quantita, setQuantita] = useState(1);
  const [trasporto, setTrasporto] = useState(null);
  const [modalVisibile, setModalVisibile] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  
  const scale = useRef(new Animated.Value(1)).current;
  const translateX = useRef(new Animated.Value(0)).current;
  const translateY = useRef(new Animated.Value(0)).current;
  const lastTranslate = useRef({ x: 0, y: 0 });

  // Prezzi
  const PREZZO_BASE = 55;
  const PREZZO_LAVORAZIONE = 70;

  // Opzioni trasporto semplificate
  const opzioniTrasporto = [
    { id: 'nessuno', nome: 'Ritiro in laboratorio', prezzo: 0 },
    { id: 'nord', nome: 'Nord Italia', prezzo: 120 },
    { id: 'centro', nome: 'Centro Italia', prezzo: 180 },
  ];

  // Maschere grafiche con PNG trasparenti per sabbiatura
  const maschereGrafiche = [
    {
     id: 'stuccoNest',
      nome: 'STUCCO_NEST',
      uri: 'https://snack-code-uploads.s3.us-west-1.amazonaws.com/~asset/ac2128332ec52a90bab392979191c2fd',
      tipo: 'sabbiatura'
    },
    {
      id: 'stucco_traccia',
      nome: 'STUCCO_TRACCIA',
      uri: 'https://snack-code-uploads.s3.us-west-1.amazonaws.com/~asset/3375986a55a2a01da702572e34bd57b2',
      tipo: 'sabbiatura'
    },
    {
      id: 'intreccio',
      nome: 'INTRECCIO',
      uri: 'https://snack-code-uploads.s3.us-west-1.amazonaws.com/~asset/be31c1db5c1ff791966b3e26057db0d4',
      tipo: 'sabbiatura'
    },
    {
      id: 'pieddepoulle',
      nome: 'PIEDDEPOULLE',
      uri: 'https://snack-code-uploads.s3.us-west-1.amazonaws.com/~asset/ab43aaf4265c7b7c663ecdae3b7d2d9b',
      tipo: 'sabbiatura'
    },
    {
      id: 'statusa',
      nome: 'STATUSA',
      uri: 'https://snack-code-uploads.s3.us-west-1.amazonaws.com/~asset/0e6f1035db7e0da999f3ac54558fe968',
      tipo: 'sabbiatura'
    },
    {
      id: 'rigato',
      nome: 'RIGATO',
      uri: 'https://snack-code-uploads.s3.us-west-1.amazonaws.com/~asset/afdd271fa4434797f3990cf23775ac7c',
      tipo: 'sabbiatura'
    },
  ];

  // Catalogo completo ma semplificato
  const catalogoLastre = [
    // Balance Full Body
    { id: 1, nome: "NUDE", collezione: "Balance Full Body", image: "https://www.irisfmg.it/app/uploads/fmgimg_repo/balance/_pavimenti/nude/texture/fm-balance-nude-_-nat-120120-f1-igp120570.jpg", colore: "#FFFFFF", codice: "BAL-NUD" },
    { id: 2, nome: "STEEL BLUE", collezione: "Balance Full Body", image: "https://www.irisfmg.it/app/uploads/fmgimg_repo/balance/_pavimenti/steel-blue/texture/fm-balance-steel_blue-_-nat-120120-f1-igp120574.jpg", colore: "#8C8C8C", codice: "BAL-STE" },
    { id: 3, nome: "MUD NATURALE", collezione: "Balance Full Body", image: "https://www.irisfmg.it/app/uploads/fmgimg_repo/balance/_pavimenti/mud/texture/fm-balance-mud-_-nat-120120-f1-igp120572.jpg", colore: "#2A2A2A", codice: "BAL-MUD" },
    { id: 4, nome: "MUSTARD", collezione: "Balance Full Body", image: "https://www.irisfmg.it/app/uploads/fmgimg_repo/balance/_pavimenti/mustard/texture/fm-balance-mustard-_-nat-120120-f1-igp120577.jpg", colore: "#D4C8B5", codice: "BAL-MUS" },
    
    // Terrapura Full Body
    { id: 5, nome: "AVIO PURA", collezione: "Terrapura Full Body", image: "https://www.irisfmg.it/app/uploads/fmgimg_repo/full-body/terrapura/_pavimenti/pura-avio/texture/fm-terrapura-pura_avio-_-_-120120-f1-.jpg", colore: "#F5F5F5", codice: "TER-AVI" },
    { id: 6, nome: "GREIGE TERRA", collezione: "Terrapura Full Body", image: "https://www.irisfmg.it/app/uploads/fmgimg_repo/full-body/terrapura/_pavimenti/pura-greige/texture/fm-terrapura-pura_greige-_-_-120120-f1-.jpg", colore: "#7A7A7A", codice: "TER-GRE" },
    { id: 7, nome: "BIANCO PURA", collezione: "Terrapura Full Body", image: "https://www.irisfmg.it/app/uploads/fmgimg_repo/full-body/terrapura/_pavimenti/pura-bianco/texture/fm-terrapura-pura_bianco-_-_-120120-f1-.jpg", colore: "#8B7355", codice: "TER-BIA" },
    { id: 8, nome: "ANTRACE GREZZO", collezione: "Terrapura Full Body", image: "https://www.irisfmg.it/app/uploads/fmgimg_repo/full-body/terrapura/_pavimenti/pura-antracite/texture/fm-terrapura-pura_antracite-_-_-120120-f1-.jpg", colore: "#A0A0A0", codice: "TER-ANT" },
    { id: 9, nome: "ROSA", collezione: "Terrapura Full Body", image: "https://www.irisfmg.it/app/uploads/fmgimg_repo/full-body/terrapura/_pavimenti/pura-rosa/texture/fm-terrapura-pura_rosa-_-_-120120-f4-.jpg", colore: "#A0A0A0", codice: "TER-ROS" },
  ];

  const calcolaTotale = () => {
    const prezzoLavorazione = (tipoLavorazione && mascheraSelezionata) ? PREZZO_LAVORAZIONE : 0;
    const prezzoUnitario = PREZZO_BASE + prezzoLavorazione;
    const prezzoLastre = prezzoUnitario * quantita;
    const prezzoTrasporto = trasporto ? opzioniTrasporto.find(t => t.id === trasporto).prezzo : 0;
    return prezzoLastre + prezzoTrasporto;
  };

  const selezionaLastra = (lastra) => {
    setLastraSelezionata(lastra);
    setTipoLavorazione(null);
    setMascheraSelezionata(null);
    setQuantita(1);
    setTrasporto(null);
    setIsZoomed(false);
    // Reset animazioni
    scale.setValue(1);
    translateX.setValue(0);
    translateY.setValue(0);
    lastTranslate.current = { x: 0, y: 0 };
    setModalVisibile(true);
  };

  // PanResponder corretto per iOS
  const panResponder = useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        translateX.setOffset(translateX._value);
        translateY.setOffset(translateY._value);
        translateX.setValue(0);
        translateY.setValue(0);
      },
      onPanResponderMove: Animated.event(
        [
          null,
          { dx: translateX, dy: translateY }
        ],
        { useNativeDriver: false }
      ),
      onPanResponderRelease: () => {
        translateX.flattenOffset();
        translateY.flattenOffset();
        lastTranslate.current = {
          x: translateX._value,
          y: translateY._value
        };
      },
    })
  ).current;

  const toggleZoom = () => {
    if (isZoomed) {
      // Zoom out - torna alla dimensione originale
      Animated.parallel([
        Animated.spring(scale, {
          toValue: 1,
          useNativeDriver: true,
        }),
        Animated.spring(translateX, {
          toValue: 0,
          useNativeDriver: true,
        }),
        Animated.spring(translateY, {
          toValue: 0,
          useNativeDriver: true,
        }),
      ]).start(() => {
        lastTranslate.current = { x: 0, y: 0 };
      });
    } else {
      // Zoom in - ingrandisci 3x
      Animated.spring(scale, {
        toValue: 3,
        useNativeDriver: true,
      }).start();
    }
    setIsZoomed(!isZoomed);
  };

const inviaOrdine = () => {
  if (!lastraSelezionata) return;

  const totale = calcolaTotale();
  const prezzoUnitario = PREZZO_BASE + ((tipoLavorazione && mascheraSelezionata) ? PREZZO_LAVORAZIONE : 0);
  
  // Testo email semplificato e più corto
  const corpoEmail = `
ORDINE OVERLAB - CONFIGURATORE LASTRE

ANAGRAFICA CLIENTE:
Nome/Ragione Sociale: _________________________
Indirizzo: _________________________
Città: _________________________ CAP: _________________________
Telefono: _________________________ Email: _________________________
P.IVA/CF: _________________________

DETTAGLIO ORDINE:
Lastra: ${lastraSelezionata.nome} (${lastraSelezionata.codice})
Collezione: ${lastraSelezionata.collezione}
Lavorazione: ${tipoLavorazione && mascheraSelezionata ? 
  `${tipoLavorazione} - ${mascheraSelezionata.nome} (${mascheraSelezionata.id.toUpperCase()})` 
  : 'Nessuna'}
Quantità: ${quantita} lastre (120x60 cm)

PREVENTIVO:
Prezzo unitario: €${prezzoUnitario}
Quantità: ${quantita} pezzi
Totale: €${totale}

Consegna: 15 giorni lavorativi
Pagamento: 50% ordine, 50% consegna

Compilare i dati anagrafici e rispondere a questa email.

ordini@overlab.it
  `.trim();

  // Codifica URL corretta
  const emailBody = encodeURIComponent(corpoEmail);
  const emailSubject = encodeURIComponent(`Ordine OVERLAB - ${lastraSelezionata.codice}`);
  
  Linking.openURL(`mailto:ordini@overlab.it?subject=${emailSubject}&body=${emailBody}`)
    .catch(() => Alert.alert('Errore', 'Impossibile aprire l\'app email. Controlla la configurazione.'));

  Alert.alert('Email Pronta', 'Apri l\'app email per completare l\'ordine');
  setModalVisibile(false);
  };

  const renderAnteprima = () => {
    if (!lastraSelezionata) return null;

    return (
      <View style={styles.anteprima}>
        <Text style={styles.titoloAnteprima}>Anteprima Lastra</Text>
        
        <View style={styles.zoomContainer}>
          <TouchableOpacity 
            style={[
              styles.zoomButton, 
              isZoomed ? styles.zoomButtonActive : styles.zoomButtonInactive
            ]} 
            onPress={toggleZoom}
          >
            <Text style={styles.zoomButtonText}>
              {isZoomed ? '🔍 Riduci' : '🔍 Ingrandisci 3x'}
            </Text>
          </TouchableOpacity>
          
          {isZoomed && (
            <Text style={styles.istruzioniPan}>
              👆 Trascina per muoverti nella lastra
            </Text>
          )}
        </View>

        <View style={styles.lastraVerticalContainer}>
          <View style={styles.touchableArea} {...panResponder.panHandlers}>
            <Animated.View
              style={[
                styles.lastraVerticale,
                {
                  transform: [
                    { scale: scale },
                    { translateX: translateX },
                    { translateY: translateY }
                  ]
                }
              ]}
            >
              {/* Base della lastra con immagine reale in verticale */}
              <SafeImage 
                source={{ uri: lastraSelezionata.image }} 
                style={styles.lastraVerticalImage}
                resizeMode="cover"
              />
              
              {/* Maschera grafica PNG trasparente sovrapposta */}
              {mascheraSelezionata && tipoLavorazione === 'sabbiatura' && (
                <View style={styles.mascheraVerticalOverlay}>
                  <SafeImage 
                    source={{ uri: mascheraSelezionata.uri }} 
                    style={styles.mascheraVerticalImage}
                    resizeMode="cover"
                  />
                  {/* Effetto visivo per sabbiatura */}
                  <View style={styles.effettoSabbiatura} />
                </View>
              )}
              
              {/* Per satinatura mostriamo un effetto diverso */}
              {tipoLavorazione === 'satinatura' && (
                <View style={styles.effettoSatinatura}>
                  <Text style={styles.testoSatinatura}>EFFETTO SATINATURA</Text>
                </View>
              )}
            </Animated.View>
          </View>
        </View>
        
        <View style={styles.legenda}>
          <Text style={styles.legendaTesto}>
            {lastraSelezionata.nome} - {lastraSelezionata.collezione}
          </Text>
          {mascheraSelezionata && tipoLavorazione && (
            <Text style={styles.legendaTesto}>
              {tipoLavorazione.toUpperCase()}: {mascheraSelezionata.nome}
            </Text>
          )}
        </View>
      </View>
    );
  };

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.logoContainer}>
          <Text style={styles.logoOver}>OVER</Text>
          <Text style={styles.logoLab}>Lab</Text>
        </View>
        <Text style={styles.slogan}>— material experiences —</Text>
      </View>

      {/* Catalogo */}
      <ScrollView style={styles.catalogo}>
        <Text style={styles.titoloSezione}>Balance Full Body</Text>
        <View style={styles.griglia}>
          {catalogoLastre.filter(l => l.collezione === "Balance Full Body").map(lastra => (
            <TouchableOpacity key={lastra.id} style={styles.card} onPress={() => selezionaLastra(lastra)}>
              <SafeImage source={{ uri: lastra.image }} style={styles.immagine} />
              <Text style={styles.nomeLastra}>{lastra.nome}</Text>
              <Text style={styles.codiceLastra}>{lastra.codice}</Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.titoloSezione}>Terrapura Full Body</Text>
        <View style={styles.griglia}>
          {catalogoLastre.filter(l => l.collezione === "Terrapura Full Body").map(lastra => (
            <TouchableOpacity key={lastra.id} style={styles.card} onPress={() => selezionaLastra(lastra)}>
              <SafeImage source={{ uri: lastra.image }} style={styles.immagine} />
              <Text style={styles.nomeLastra}>{lastra.nome}</Text>
              <Text style={styles.codiceLastra}>{lastra.codice}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Modal Configurazione */}
      <Modal visible={modalVisibile} animationType="slide">
        <View style={styles.modal}>
          {lastraSelezionata && (
            <>
              <View style={styles.modalHeader}>
                <Text style={styles.modalTitolo}>{lastraSelezionata.nome}</Text>
                <TouchableOpacity onPress={() => setModalVisibile(false)}>
                  <Text style={styles.chiudi}>✕</Text>
                </TouchableOpacity>
              </View>

              <ScrollView style={styles.modalContent} contentContainerStyle={styles.modalContentContainer}>
                {/* Anteprima con grafiche in verticale e zoom */}
                {renderAnteprima()}

                {/* Tipo Lavorazione */}
                <Text style={styles.sottotitolo}>Tipo di Lavorazione</Text>
                <View style={styles.lavorazioniRow}>
                  <TouchableOpacity
                    style={[styles.bottoneLavorazione, tipoLavorazione === 'sabbiatura' && styles.bottoneSelezionato]}
                    onPress={() => setTipoLavorazione('sabbiatura')}
                  >
                    <Text style={styles.testoLavorazione}>Sabbiatura</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.bottoneLavorazione, tipoLavorazione === 'satinatura' && styles.bottoneSelezionato]}
                    onPress={() => setTipoLavorazione('satinatura')}
                  >
                    <Text style={styles.testoLavorazione}>Satinatura</Text>
                  </TouchableOpacity>
                </View>

                {/* Maschere Grafiche per Sabbiatura */}
                {tipoLavorazione === 'sabbiatura' && (
                  <View style={styles.maschereContainer}>
                    <Text style={styles.sottotitolo}>Maschere Grafiche Sabbiatura</Text>
                    <Text style={styles.descrizioneMaschere}>
                      Seleziona una maschera PNG trasparente da applicare sulla lastra
                    </Text>
                    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
                      {maschereGrafiche.map(maschera => (
                        <TouchableOpacity
                          key={maschera.id}
                          style={[styles.mascheraButton, mascheraSelezionata?.id === maschera.id && styles.mascheraSelezionata]}
                          onPress={() => setMascheraSelezionata(maschera)}
                        >
                          <View style={styles.mascheraThumbContainer}>
                            <View style={styles.sfondoMaschera}>
                              <SafeImage 
                                source={{ uri: maschera.uri }} 
                                style={styles.mascheraThumb}
                                resizeMode="contain"
                              />
                            </View>
                          </View>
                          <Text style={styles.mascheraNome}>{maschera.nome}</Text>
                        </TouchableOpacity>
                      ))}
                    </ScrollView>
                  </View>
                )}

                {/* Messaggio per Satinatura */}
                {tipoLavorazione === 'satinatura' && (
                  <View style={styles.infoSatinatura}>
                    <Text style={styles.sottotitolo}>Satinatura Uniforme</Text>
                    <Text style={styles.descrizioneSatinatura}>
                      La satinatura verrà applicata uniformemente sull'intera superficie della lastra, 
                      creando un effetto opaco e setoso.
                    </Text>
                  </View>
                )}

                {/* Quantità */}
                <Text style={styles.sottotitolo}>Quantità</Text>
                <View style={styles.quantitaContainer}>
                  <TouchableOpacity style={styles.bottoneQuantita} onPress={() => setQuantita(Math.max(1, quantita - 1))}>
                    <Text style={styles.testoQuantita}>-</Text>
                  </TouchableOpacity>
                  <Text style={styles.numeroQuantita}>{quantita}</Text>
                  <TouchableOpacity style={styles.bottoneQuantita} onPress={() => setQuantita(quantita + 1)}>
                    <Text style={styles.testoQuantita}>+</Text>
                  </TouchableOpacity>
                </View>

                {/* Trasporto */}
                <Text style={styles.sottotitolo}>Trasporto</Text>
                {opzioniTrasporto.map(trasp => (
                  <TouchableOpacity
                    key={trasp.id}
                    style={[styles.bottoneTrasporto, trasporto === trasp.id && styles.bottoneSelezionato]}
                    onPress={() => setTrasporto(trasp.id)}
                  >
                    <Text style={styles.nomeTrasporto}>{trasp.nome}</Text>
                    <Text style={styles.prezzoTrasporto}>€{trasp.prezzo}</Text>
                  </TouchableOpacity>
                ))}

                {/* Preventivo */}
                <View style={styles.preventivo}>
                  <Text style={styles.preventivoTitolo}>Preventivo: €{calcolaTotale()}</Text>
                  <Text style={styles.tempiConsegna}>Consegna: 15 giorni lavorativi</Text>
                </View>

                {/* Ordine */}
                <TouchableOpacity style={styles.bottoneOrdina} onPress={inviaOrdine}>
                  <Text style={styles.testoOrdina}>Invia Ordine</Text>
                </TouchableOpacity>
              </ScrollView>
            </>
          )}
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#faf8f2' },
  header: {
    backgroundColor: '#35404d',
    padding: 20, 
    paddingTop: 50, 
    alignItems: 'center',
    borderBottomWidth: 1, 
    borderBottomColor: '#2a3440'
  },
  logoContainer: { flexDirection: 'row', alignItems: 'baseline', marginBottom: 4 },
  logoOver: { 
    fontSize: 28, 
    fontWeight: '800', 
    color: '#f7f5ee'
  },
  logoLab: { 
    fontSize: 28, 
    fontWeight: '300', 
    color: '#f7f5ee',
    marginLeft: 2 
  },
  slogan: { 
    fontSize: 12, 
    fontWeight: '300', 
    color: '#f7f5ee',
    letterSpacing: 1 
  },
  catalogo: { flex: 1, padding: 16 },
  titoloSezione: { fontSize: 16, fontWeight: '600', color: '#36414d', marginBottom: 12, marginTop: 8 },
  griglia: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  card: {
    width: '48%', backgroundColor: '#ffffff', borderRadius: 8, padding: 12, marginBottom: 12,
    shadowColor: '#d7b999', shadowOffset: { width: 0, height: 2 }, shadowOpacity: 0.1, shadowRadius: 4, elevation: 2,
  },
  immagine: { width: '100%', height: 100, borderRadius: 6, marginBottom: 8 },
  nomeLastra: { fontSize: 13, fontWeight: '600', color: '#36414d', textAlign: 'center' },
  codiceLastra: { fontSize: 11, fontWeight: '300', color: '#666', textAlign: 'center', marginTop: 2 },
  modal: { flex: 1, backgroundColor: '#faf8f2' },
  modalHeader: {
    flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center',
    padding: 20, paddingTop: 50, backgroundColor: '#ffffff', borderBottomWidth: 1, borderBottomColor: '#f0f0f0'
  },
  modalTitolo: { fontSize: 18, fontWeight: '600', color: '#36414d' },
  chiudi: { fontSize: 20, color: '#666' },
  modalContent: { flex: 1 },
  modalContentContainer: { padding: 20 },
  
  // STILI ANTEPRIMA
  anteprima: { 
    alignItems: 'center', 
    marginBottom: 24 
  },
  titoloAnteprima: {
    fontSize: 16,
    fontWeight: '600',
    color: '#36414d',
    marginBottom: 10,
    textAlign: 'center'
  },
  zoomContainer: {
    marginBottom: 15,
    alignItems: 'center',
    zIndex: 10,
  },
  zoomButton: {
    paddingHorizontal: 20,
    paddingVertical: 12,
    borderRadius: 25,
    marginBottom: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 3,
    elevation: 5,
  },
  zoomButtonInactive: {
    backgroundColor: '#36414d',
  },
  zoomButtonActive: {
    backgroundColor: '#e74c3c',
  },
  zoomButtonText: {
    color: '#ffffff',
    fontSize: 14,
    fontWeight: '600',
  },
  istruzioniPan: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
    textAlign: 'center',
    backgroundColor: 'rgba(255,255,255,0.8)',
    padding: 5,
    borderRadius: 10,
  },
  lastraVerticalContainer: {
    width: '100%',
    height: 350,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 15,
    backgroundColor: '#f8f8f8',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  touchableArea: {
    width: '100%',
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  lastraVerticale: {
    width: 150,
    height: 300,
    borderRadius: 8,
    overflow: 'hidden',
    position: 'relative',
  },
  lastraVerticalImage: {
    width: '100%',
    height: '100%',
  },
  mascheraVerticalOverlay: { 
    position: 'absolute', 
    top: 0, 
    left: 0, 
    right: 0, 
    bottom: 0 
  },
  mascheraVerticalImage: { 
    width: '100%', 
    height: '100%'
  },
  effettoSabbiatura: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(139, 69, 19, 0.3)',
    mixBlendMode: 'multiply'
  },
  effettoSatinatura: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(255, 255, 255, 0.6)',
    justifyContent: 'center',
    alignItems: 'center'
  },
  testoSatinatura: {
    fontSize: 12,
    fontWeight: '600',
    color: '#36414d',
    textAlign: 'center'
  },
  legenda: { 
    marginTop: 12, 
    padding: 8, 
    backgroundColor: '#ffffff', 
    borderRadius: 6,
    minWidth: 200,
  },
  legendaTesto: { 
    fontSize: 12, 
    fontWeight: '400', 
    color: '#36414d', 
    textAlign: 'center',
    marginBottom: 2
  },
  
  // MASCHERE STILI
  maschereContainer: { 
    marginBottom: 20 
  },
  descrizioneMaschere: {
    fontSize: 12,
    color: '#666',
    marginBottom: 12,
    fontStyle: 'italic'
  },
  mascheraButton: {
    width: 100, 
    backgroundColor: '#ffffff', 
    padding: 10, 
    borderRadius: 8, 
    marginHorizontal: 5, 
    alignItems: 'center',
    shadowColor: '#d7b999', 
    shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.1, 
    shadowRadius: 4, 
    elevation: 2,
  },
  mascheraSelezionata: { 
    backgroundColor: '#f8f4ec', 
    borderWidth: 1, 
    borderColor: '#d7b999' 
  },
  mascheraThumbContainer: {
    width: 60,
    height: 60,
    marginBottom: 6
  },
  sfondoMaschera: {
    width: '100%',
    height: '100%',
    backgroundColor: '#f0f0f0',
    borderRadius: 4,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center'
  },
  mascheraThumb: { 
    width: '90%', 
    height: '90%'
  },
  mascheraNome: { 
    fontSize: 11, 
    fontWeight: '500', 
    color: '#36414d', 
    textAlign: 'center' 
  },
  
  // RESTO STILI
  sottotitolo: { 
    fontSize: 16, 
    fontWeight: '600', 
    color: '#36414d', 
    marginBottom: 12, 
    marginTop: 10 
  },
  lavorazioniRow: { 
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    marginBottom: 20 
  },
  bottoneLavorazione: {
    flex: 1, 
    backgroundColor: '#ffffff', 
    padding: 16, 
    borderRadius: 8, 
    marginHorizontal: 4, 
    alignItems: 'center',
    shadowColor: '#d7b999', 
    shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.1, 
    shadowRadius: 4, 
    elevation: 2,
  },
  bottoneSelezionato: { 
    backgroundColor: '#f8f4ec', 
    borderWidth: 1, 
    borderColor: '#d7b999' 
  },
  testoLavorazione: { 
    fontSize: 14, 
    fontWeight: '500', 
    color: '#36414d' 
  },
  infoSatinatura: {
    backgroundColor: '#ffffff',
    padding: 16,
    borderRadius: 8,
    marginBottom: 20
  },
  descrizioneSatinatura: {
    fontSize: 12,
    color: '#666',
    lineHeight: 16
  },
  quantitaContainer: { 
    flexDirection: 'row', 
    alignItems: 'center', 
    justifyContent: 'center', 
    marginVertical: 20 
  },
  bottoneQuantita: { 
    backgroundColor: '#36414d', 
    width: 36, 
    height: 36, 
    borderRadius: 18, 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  testoQuantita: { 
    color: '#ffffff', 
    fontSize: 18, 
    fontWeight: '300' 
  },
  numeroQuantita: { 
    fontSize: 20, 
    fontWeight: '400', 
    color: '#36414d', 
    marginHorizontal: 20 
  },
  bottoneTrasporto: {
    flexDirection: 'row', 
    justifyContent: 'space-between', 
    alignItems: 'center',
    backgroundColor: '#ffffff', 
    padding: 16, 
    borderRadius: 8, 
    marginBottom: 8,
    shadowColor: '#d7b999', 
    shadowOffset: { width: 0, height: 2 }, 
    shadowOpacity: 0.1, 
    shadowRadius: 4, 
    elevation: 2,
  },
  nomeTrasporto: { 
    fontSize: 14, 
    fontWeight: '500', 
    color: '#36414d' 
  },
  prezzoTrasporto: { 
    fontSize: 14, 
    fontWeight: '600', 
    color: '#27ae60' 
  },
  preventivo: { 
    backgroundColor: '#ffffff', 
    padding: 20, 
    borderRadius: 8, 
    marginVertical: 20, 
    alignItems: 'center' 
  },
  preventivoTitolo: { 
    fontSize: 18, 
    fontWeight: '600', 
    color: '#36414d', 
    marginBottom: 8 
  },
  tempiConsegna: { 
    fontSize: 12, 
    fontWeight: '300', 
    color: '#666' 
  },
  bottoneOrdina: { 
    backgroundColor: '#36414d', 
    padding: 16, 
    borderRadius: 8, 
    alignItems: 'center',
    marginBottom: 30
  },
  testoOrdina: { 
    color: '#ffffff', 
    fontSize: 16, 
    fontWeight: '500' 
  },
});