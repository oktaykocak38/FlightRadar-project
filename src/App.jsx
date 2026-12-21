import { useDispatch } from "react-redux"
import Header from "./components/Header"
import Map from "./components/Map"
import { useEffect } from "react"
import { getFligts } from "./redux/actions"

const App = () => {
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(getFligts())
  },[])
  return (
    <div>
      <Header />

      <Map />
    </div>
  )
}

export default App