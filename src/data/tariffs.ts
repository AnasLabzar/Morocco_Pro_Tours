export interface Tariff {
  id: string;
  name: string;
  price1to4: number;
  price1to8: number;
  category: 'Transfer' | 'Tour' | 'Excursion' | 'Other';
  note?: string;
}

export const tariffs: Tariff[] = [
  { id: 'arrivee-depart', name: 'ARRIVEE / DEPART', price1to4: 100, price1to8: 150, category: 'Transfer' },
  { id: 'visite-ville-demi', name: 'VISITE DE VILLE ½ JOURNEE', price1to4: 500, price1to8: 600, category: 'Tour' },
  { id: 'visite-ville-journee', name: 'VISITE DE VILLE LA JOURNEE', price1to4: 800, price1to8: 900, category: 'Tour' },
  { id: 'el-jadida', name: 'EL JADIDA', price1to4: 1200, price1to8: 1200, category: 'Transfer' },
  { id: 'excursion-ourika', name: 'EXCURSION OURIKA', price1to4: 600, price1to8: 700, category: 'Excursion' },
  { id: 'excursion-essaouira', name: 'EXCURSION ESSAOUIRA', price1to4: 1200, price1to8: 1300, category: 'Excursion' },
  { id: 'excursion-ouzoud', name: 'EXCURSION OUZOUD', price1to4: 1200, price1to8: 1200, category: 'Excursion' },
  { id: 'excursion-ouarzazate', name: 'EXCURSION OUARZAZATE', price1to4: 1500, price1to8: 1500, category: 'Excursion' },
  { id: 'excursion-casablanca', name: 'EXCURSION CASABLANCA', price1to4: 2000, price1to8: 2000, category: 'Excursion' },
  { id: 'casa-aeroport', name: 'CASA AEROPORT', price1to4: 1500, price1to8: 1500, category: 'Transfer' },
  { id: 'casa-centre-ville', name: 'CASA CENTRE VILLE', price1to4: 1600, price1to8: 1600, category: 'Transfer' },
  { id: 'excursion-imlil', name: 'EXCURSION IMLIL', price1to4: 700, price1to8: 700, category: 'Excursion' },
  { id: 'barrage-lalla-takerkoust', name: 'BARRAGE LALLA TAKERKOUST', price1to4: 600, price1to8: 600, category: 'Excursion' },
  { id: 'transfert-agadir', name: 'TRANSFERT AGADIR', price1to4: 1600, price1to8: 1600, category: 'Transfer' },
  { id: 'agadir-taghazoute', name: 'AGADIR TAGHAZOUTE', price1to4: 1800, price1to8: 1800, category: 'Transfer' },
  { id: 'transfert-fes', name: 'TRANSFERT FES', price1to4: 2500, price1to8: 2500, category: 'Transfer' },
  { id: 'transfert-tanger', name: 'TRANSFERT TANGER', price1to4: 4500, price1to8: 4500, category: 'Transfer' },
  { id: 'transfert-rabat', name: 'TRANSFERT RABAT', price1to4: 2000, price1to8: 2000, category: 'Transfer' },
  { id: 'mise-a-dispo', name: 'MISE A DISPO', price1to4: 1200, price1to8: 1200, category: 'Other' },
  { id: 'merzouga-3-jrs', name: 'MERZOUGA 3 JRS', price1to4: 1400, price1to8: 1400, category: 'Tour', note: '/JOUR' },
  { id: 'agafay-demi', name: 'AGAFAY ½ JOURNEE', price1to4: 700, price1to8: 700, category: 'Excursion' },
];
