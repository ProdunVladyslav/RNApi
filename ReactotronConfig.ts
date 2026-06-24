import Reactotron from 'reactotron-react-native'

Reactotron
  .configure({ host: '10.0.2.2' })
  .useReactNative({ networking: true })
  .connect()
