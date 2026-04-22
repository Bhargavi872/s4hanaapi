using { gwsample } from './external/gwsample';
service sampledetails{
    entity VH_CountrySet as select from gwsample.VH_CountrySet{
      Land1,
      Landx,
      Natio
    }
}