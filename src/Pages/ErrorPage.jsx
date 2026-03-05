import { Header } from '../Components/Header';

export const ErrorPage = () => {
  return (
    <>
      <title>page not found</title>
      <Header />
      
      <div className="errorMessage">
        <p>404 Page Not Found</p>
      </div>
    </>
  )
}