export type MetalKey = 'gold' | 'silver' | 'platinum' | 'palladium';

export type RootStackParamList = {
  Home: undefined;
  MetalDetails: { metalKey: MetalKey };
};
