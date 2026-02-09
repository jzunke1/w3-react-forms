import { useState } from "react";
import "../components/NewCountry.css";
import trigger from "../assets/trigger.svg";

export default function NewCountry(props) {
  const [countryName, setCountryName] = useState("");
  const [showDialog, setShowDialog] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (countryName.trim().length > 0) {
      props.onAdd(countryName.trim());
      hideDialog();
    }
  }
  function hideDialog() {
    setCountryName("");
    setShowDialog(false);
  }
  function handleKeyUp(e) {
    e.keyCode === 27 && hideDialog();
  }

  return (
    <>
      {showDialog ? (
        <form onSubmit={(e) => handleSubmit(e)} onKeyUp={(e) => handleKeyUp(e)}>
          <div id="overlay" onClick={hideDialog}></div>
          <div id="dialog">
            <header>Add New Country</header>
            <div>
              <input
                id="text"
                type="text"
                placeholder="country name"
                autoCapitalize="words"
                autoComplete="off"
                autoCorrect="off"
                autoFocus
                value={countryName}
                onChange={(e) => setCountryName(e.target.value)}
                onFocus={(e) => e.target.select()}
              />
            </div>
            <div>
              <button
                disabled={countryName.trim().length === 0}
                type="submit"
                id="save"
              >
                save
              </button>
            </div>
            <div>
              <button id="cancel" type="button" onClick={hideDialog}>
                cancel
              </button>
            </div>
          </div>
        </form>
      ) : (
        <img
          src={trigger}
          alt="Add New Country"
          id="trigger"
          onClick={() => setShowDialog(true)}
        />
      )}
    </>
  );
}