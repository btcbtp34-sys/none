// Ürün kartı: 'ürün kart.xlsx' dosyasındaki kart/alan yapısı ve örnek ürün (AF2-2C 22-1P) değerleri.
// Bu dosya Excel'den üretildi. Alan anahtarları Excel'deki 'Field key' sütunudur.

// bound: mevcut ürün alanına bağlı; number/text/date/url/yesno: ürünün teknik özelliklerinde (specs) tutulur
export type ProductCardFieldKind = 'bound' | 'number' | 'text' | 'date' | 'url' | 'yesno';
export type ProductCardBinding =
  | 'name' | 'unbrandedName' | 'description' | 'brand' | 'group' | 'system'
  | 'family' | 'type' | 'version' | 'status' | 'countries' | 'images';

export interface ProductCardField {
  key: string;
  label: string;
  unit: string;
  kind: ProductCardFieldKind;
  bind?: ProductCardBinding;
}

export interface ProductCard {
  title: string;
  fields: ProductCardField[];
}

export const PRODUCT_CARDS: ProductCard[] = [
  {
    'title': 'Temel Bilgiler',
    'fields': [
      {
        'key': 'Model',
        'label': 'Model adı',
        'unit': '',
        'kind': 'bound',
        'bind': 'name'
      },
      {
        'key': 'GenericName',
        'label': 'Genel ad (markasız)',
        'unit': '',
        'kind': 'bound',
        'bind': 'unbrandedName'
      },
      {
        'key': 'BrandModelName',
        'label': 'Marka model adı',
        'unit': '',
        'kind': 'text'
      },
      {
        'key': 'Description',
        'label': 'Açıklama',
        'unit': '',
        'kind': 'bound',
        'bind': 'description'
      }
    ]
  },
  {
    'title': 'Sınıflandırma',
    'fields': [
      {
        'key': 'Brand',
        'label': 'Marka',
        'unit': '',
        'kind': 'bound',
        'bind': 'brand'
      },
      {
        'key': 'ProductCategory',
        'label': 'Ürün kategorisi',
        'unit': '',
        'kind': 'bound',
        'bind': 'group'
      },
      {
        'key': 'System',
        'label': 'Sistem',
        'unit': '',
        'kind': 'bound',
        'bind': 'system'
      },
      {
        'key': 'Family',
        'label': 'Aile',
        'unit': '',
        'kind': 'bound',
        'bind': 'family'
      },
      {
        'key': 'Type',
        'label': 'Tip',
        'unit': '',
        'kind': 'bound',
        'bind': 'type'
      },
      {
        'key': 'ModelType',
        'label': 'Model tipi',
        'unit': '',
        'kind': 'text'
      },
      {
        'key': 'PlatformVersion',
        'label': 'Platform / nesil',
        'unit': '',
        'kind': 'bound',
        'bind': 'version'
      }
    ]
  },
  {
    'title': 'Yaşam Döngüsü ve Ticari Kodlar',
    'fields': [
      {
        'key': 'Status',
        'label': 'Durum',
        'unit': '',
        'kind': 'bound',
        'bind': 'status'
      },
      {
        'key': 'SuccessorModel',
        'label': 'Yerine gelen model',
        'unit': '',
        'kind': 'text'
      },
      {
        'key': 'PhaseOutDate',
        'label': 'Üretimden kalkış tarihi',
        'unit': '',
        'kind': 'date'
      },
      {
        'key': 'SAPNumber',
        'label': 'SAP numarası (Bosch)',
        'unit': '',
        'kind': 'text'
      },
      {
        'key': 'OracleCode',
        'label': 'Oracle / fabrika kodu (Hitachi)',
        'unit': '',
        'kind': 'text'
      },
      {
        'key': 'EAN',
        'label': 'EAN',
        'unit': '',
        'kind': 'text'
      },
      {
        'key': 'AvailableCountries',
        'label': 'Satıldığı ülkeler',
        'unit': '',
        'kind': 'bound',
        'bind': 'countries'
      }
    ]
  },
  {
    'title': 'Boyutlar',
    'fields': [
      {
        'key': 'Width_mm',
        'label': 'Genişlik',
        'unit': 'mm',
        'kind': 'number'
      },
      {
        'key': 'Height_mm',
        'label': 'Yükseklik',
        'unit': 'mm',
        'kind': 'number'
      },
      {
        'key': 'Depth_mm',
        'label': 'Derinlik',
        'unit': 'mm',
        'kind': 'number'
      }
    ]
  },
  {
    'title': 'Ağırlık ve Ambalaj',
    'fields': [
      {
        'key': 'NetWeight_kg',
        'label': 'Net ağırlık',
        'unit': 'kg',
        'kind': 'number'
      },
      {
        'key': 'GrossWeight_kg',
        'label': 'Brüt ağırlık',
        'unit': 'kg',
        'kind': 'number'
      }
    ]
  },
  {
    'title': 'Kapasite',
    'fields': [
      {
        'key': 'NominalCapacity_kW',
        'label': 'Nominal kapasite',
        'unit': 'kW',
        'kind': 'number'
      },
      {
        'key': 'CoolingCapacity_kW',
        'label': 'Soğutma kapasitesi',
        'unit': 'kW',
        'kind': 'number'
      },
      {
        'key': 'CoolingSensibleCapacity_kW',
        'label': 'Duyulur soğutma kapasitesi',
        'unit': 'kW',
        'kind': 'number'
      },
      {
        'key': 'HeatingCapacity_kW',
        'label': 'Isıtma kapasitesi',
        'unit': 'kW',
        'kind': 'number'
      }
    ]
  },
  {
    'title': 'Güç Tüketimi',
    'fields': [
      {
        'key': 'CoolingPowerInput_kW',
        'label': 'Soğutma güç tüketimi',
        'unit': 'kW',
        'kind': 'number'
      },
      {
        'key': 'HeatingPowerInput_kW',
        'label': 'Isıtma güç tüketimi',
        'unit': 'kW',
        'kind': 'number'
      }
    ]
  },
  {
    'title': 'Hava Tarafı',
    'fields': [
      {
        'key': 'AirFlowHigh_m3h',
        'label': 'Hava debisi – yüksek',
        'unit': 'm³/h',
        'kind': 'number'
      },
      {
        'key': 'AirFlowMedium_m3h',
        'label': 'Hava debisi – orta',
        'unit': 'm³/h',
        'kind': 'number'
      },
      {
        'key': 'AirFlowLow_m3h',
        'label': 'Hava debisi – düşük',
        'unit': 'm³/h',
        'kind': 'number'
      },
      {
        'key': 'ExternalStaticPressure_Pa',
        'label': 'Harici statik basınç',
        'unit': 'Pa',
        'kind': 'number'
      }
    ]
  },
  {
    'title': 'Ses',
    'fields': [
      {
        'key': 'SoundPressureHigh_dBA',
        'label': 'Ses basınç seviyesi – yüksek',
        'unit': 'dB(A)',
        'kind': 'number'
      },
      {
        'key': 'SoundPressureMedium_dBA',
        'label': 'Ses basınç seviyesi – orta',
        'unit': 'dB(A)',
        'kind': 'number'
      },
      {
        'key': 'SoundPressureLow_dBA',
        'label': 'Ses basınç seviyesi – düşük',
        'unit': 'dB(A)',
        'kind': 'number'
      },
      {
        'key': 'SoundPowerHigh_dBA',
        'label': 'Ses güç seviyesi – yüksek',
        'unit': 'dB(A)',
        'kind': 'number'
      },
      {
        'key': 'SoundPowerMedium_dBA',
        'label': 'Ses güç seviyesi – orta',
        'unit': 'dB(A)',
        'kind': 'number'
      },
      {
        'key': 'SoundPowerLow_dBA',
        'label': 'Ses güç seviyesi – düşük',
        'unit': 'dB(A)',
        'kind': 'number'
      }
    ]
  },
  {
    'title': 'Boru Bağlantıları',
    'fields': [
      {
        'key': 'LiquidPipe_mm',
        'label': 'Sıvı borusu',
        'unit': 'mm',
        'kind': 'number'
      },
      {
        'key': 'GasPipe_mm',
        'label': 'Gaz borusu',
        'unit': 'mm',
        'kind': 'number'
      },
      {
        'key': 'DrainPipe_mm',
        'label': 'Drenaj borusu',
        'unit': 'mm',
        'kind': 'number'
      }
    ]
  },
  {
    'title': 'Soğutucu Akışkan',
    'fields': [
      {
        'key': 'Refrigerant',
        'label': 'Soğutucu akışkan',
        'unit': '',
        'kind': 'text'
      },
      {
        'key': 'R32Compatible',
        'label': 'R32 uyumlu',
        'unit': '',
        'kind': 'yesno'
      }
    ]
  },
  {
    'title': 'Güç Kaynağı',
    'fields': [
      {
        'key': 'PowerSupply',
        'label': 'Güç kaynağı',
        'unit': 'V/Ph/Hz',
        'kind': 'text'
      },
      {
        'key': 'Voltage_V',
        'label': 'Gerilim',
        'unit': 'V',
        'kind': 'number'
      }
    ]
  },
  {
    'title': 'Elektrik Verileri',
    'fields': [
      {
        'key': 'MCA_A',
        'label': 'MCA (minimum devre akımı)',
        'unit': 'A',
        'kind': 'number'
      },
      {
        'key': 'MFA_A',
        'label': 'MFA (maksimum sigorta akımı)',
        'unit': 'A',
        'kind': 'number'
      }
    ]
  },
  {
    'title': 'Kablolama',
    'fields': [
      {
        'key': 'EnergyCableSource',
        'label': 'Güç kablosu çıkışı',
        'unit': '',
        'kind': 'text'
      },
      {
        'key': 'EnergyCableType',
        'label': 'Güç kablosu tipi',
        'unit': '',
        'kind': 'text'
      },
      {
        'key': 'EnergyCableThickness_mm2',
        'label': 'Güç kablosu kesiti',
        'unit': 'mm²',
        'kind': 'number'
      },
      {
        'key': 'CommCableSource',
        'label': 'İletişim kablosu çıkışı',
        'unit': '',
        'kind': 'text'
      },
      {
        'key': 'CommCableType',
        'label': 'İletişim kablosu tipi',
        'unit': '',
        'kind': 'text'
      },
      {
        'key': 'CommCableTypeWithSBox',
        'label': 'SBox ile iletişim kablosu tipi',
        'unit': '',
        'kind': 'text'
      },
      {
        'key': 'CommCableThickness_mm2',
        'label': 'İletişim kablosu kesiti',
        'unit': 'mm²',
        'kind': 'number'
      }
    ]
  },
  {
    'title': 'Montaj',
    'fields': [
      {
        'key': 'MountingHeight_m',
        'label': 'Montaj yüksekliği',
        'unit': 'm',
        'kind': 'number'
      }
    ]
  },
  {
    'title': 'İlgili Ürünler',
    'fields': [
      {
        'key': 'CompatiblePanel',
        'label': 'Uyumlu panel',
        'unit': '',
        'kind': 'text'
      },
      {
        'key': 'PackagedController',
        'label': 'Paket kumanda',
        'unit': '',
        'kind': 'text'
      }
    ]
  },
  {
    'title': 'Medya',
    'fields': [
      {
        'key': 'Images',
        'label': 'Ürün görselleri',
        'unit': '',
        'kind': 'bound',
        'bind': 'images'
      }
    ]
  },
  {
    'title': 'Dokümanlar',
    'fields': [
      {
        'key': 'CatalogueLink',
        'label': 'Katalog bağlantısı',
        'unit': '',
        'kind': 'url'
      },
      {
        'key': 'Datasheet',
        'label': 'Teknik föy',
        'unit': '',
        'kind': 'url'
      },
      {
        'key': 'IOMManual',
        'label': 'Montaj / kullanım kılavuzu',
        'unit': '',
        'kind': 'url'
      },
      {
        'key': 'BIMFile',
        'label': 'BIM / Revit ailesi',
        'unit': '',
        'kind': 'url'
      }
    ]
  }
];

// Örnek ürünün katalog bilgileri ve teknik özellikleri (Excel'deki değerler; güç tüketimi W → kW)
export const AF2_2C_SAMPLE = {
  'name': 'AF2-2C 22-1P',
  'unbrandedName': 'AF2-2C 22-1P',
  'family': 'AF2-2C',
  'type': '2 Way Cassette',
  'system': 'VRF',
  'version': 'V8',
  'status': 'Aktif'
};

export const AF2_2C_SAMPLE_SPECS: Record<string, string> = {
  'BrandModelName': 'AF2-2C 22-1P',
  'NominalCapacity_kW': '2.2',
  'PowerSupply': '230/1/50',
  'CoolingCapacity_kW': '2.2',
  'CoolingSensibleCapacity_kW': '1.9',
  'CoolingPowerInput_kW': '0.035',
  'HeatingCapacity_kW': '2.6',
  'HeatingPowerInput_kW': '0.035',
  'AirFlowHigh_m3h': '654',
  'AirFlowMedium_m3h': '530',
  'AirFlowLow_m3h': '410',
  'SoundPressureHigh_dBA': '33',
  'SoundPressureMedium_dBA': '29',
  'SoundPressureLow_dBA': '24',
  'SoundPowerHigh_dBA': '49',
  'SoundPowerMedium_dBA': '45',
  'SoundPowerLow_dBA': '40',
  'Width_mm': '1172',
  'Height_mm': '299',
  'Depth_mm': '591',
  'NetWeight_kg': '29.7',
  'GrossWeight_kg': '36.3',
  'LiquidPipe_mm': '6.35',
  'GasPipe_mm': '12.7',
  'DrainPipe_mm': '32',
  'EnergyCableSource': 'IDU',
  'CommCableType': 'M1M2',
  'CommCableTypeWithSBox': 'B1B2B3',
  'MFA_A': '15',
  'MCA_A': '0.47',
  'CompatiblePanel': 'AF2-P 2C',
  'MountingHeight_m': '1.8',
  'Refrigerant': 'R410A;R32',
  'R32Compatible': 'yes'
};
