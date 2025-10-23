import React, { useState, useEffect } from 'react';
import './App.css'; // CSS-Datei importieren
import { useNavigate } from 'react-router-dom';
import './ImpressDesign.css';

const Impressum = () => {
  const [content, setContent] = useState('A');

  const navigate = useNavigate();
  
  const sitename = "Impressum";

  const showProduct = () => {
    window.location.href = "/Produkte";
  };

  const showImpressum = () => {
    window.location.href = "/Impressum";
  };
  
  const showStartPage = () => {
    window.location.href = "/";
  }

  const showShop=()=> {
    window.location.href = "/Shop";
  }

  const showAboutUs= ()=> {
    window.location.href = "/AboutUs";
  }

  const showLoginPage = () => {
    window.location.href = "/LoginPage";
  }
  const navigateTo = (path) => {
    window.location.href = path;
  };
  return(
    
    <div style={{backgroundColor:'white'}}>
      
      <div className='horizontal-bar'>
        <img className='logo' src='/Linktofront.png' width={70} onClick={showStartPage}></img>
        <button className='button' onClick={showStartPage} style={{fontWeight:'bold'}}>Home</button>
        <button className='button' onClick={showAboutUs}>Über uns</button>
        <button className='button' onClick={showProduct}>Produkte</button>
        <button className="button" onClick={() => navigateTo("/Energie")}>Energie</button>
        <button className="button" onClick={() => navigateTo("/Galery")}>Galerie</button>
      </div>
      
      
        <div style={{textAlign: 'left', paddingLeft: '6%', paddingRight: '6%'}}>
         <h1 style={{fontSize: '90%'}}>Datenschutzerklärung</h1>
            <h3>1. Einleitung</h3>
                <p style={{paddingLeft: '4%'}}>
                    Wir nehmen den Schutz Ihrer persönlichen Daten sehr ernst. Nachfolgend informieren wir Sie darüber, welche Daten wir erheben, wie wir diese nutzen und welche Rechte Sie in Bezug auf Ihre Daten haben.
                </p>
            <h3 >2. Verantwortliche Stelle</h3>
                
            <p style={{paddingLeft: '4%'}}>Verantwortlich für die Datenverarbeitung auf dieser Website ist:</p>
                    <div style={{paddingLeft: '7%'}}>
                        <p>Zellhofer’s Feldwiesner</p>
                        <p>Bernadette und Thomas Hackl-Lehner</p>
                        <p>Thomasreit 9</p>
                        <p>4364 St. Thomas am Blasenstein</p>
                        <p>07265/5362</p>
                        <p>zellhofer@epmail.at</p>
                    </div>
            <h3>3. Erhebung und Speicherung personenbezogener Daten sowie Art und Zweck von deren Verwendung</h3>
                <h4 style={{paddingLeft: '4%'}}>a. Beim Besuch der Website</h4>
                        <p style={{paddingLeft: '5%'}}>Beim Aufrufen unserer Website werden automatisch Informationen durch den auf Ihrem Endgerät zum Einsatz kommenden Browser an unseren Server gesendet. Diese Informationen werden temporär in einem sogenannten Logfile gespeichert. Folgende Informationen werden dabei erfasst:</p>
                            <div style={{paddingLeft: '7%'}}>
                                <p>-IP-Adresse des anfragenden Rechners,</p>
                                <p>-Datum und Uhrzeit des Zugriffs,</p>
                                <p>-Name und URL der abgerufenen Datei,</p>
                                <p>-Website, von der aus der Zugriff erfolgt (Referrer-URL),</p>
                                <p>-verwendeter Browser und ggf. das Betriebssystem Ihres Rechners.</p>
                            </div>
                        <p style={{paddingLeft: '5%'}}>Die genannten Daten werden durch uns zu folgenden Zwecken verarbeitet:</p>
                            <div style={{paddingLeft: '7%'}}>
                                <p>-Gewährleistung eines reibungslosen Verbindungsaufbaus der Website,</p>
                                <p>-Gewährleistung einer komfortablen Nutzung unserer Website,</p>
                                <p>-Auswertung der Systemsicherheit und -stabilität sowie</p>
                                <p>-zu weiteren administrativen Zwecken.</p>
                            </div>
                <h4 style={{paddingLeft: '4%'}}>b. Kontaktformular und E-Mail-Kontakt</h4>
                    <p style={{paddingLeft: '5%'}}>
                        Wenn Sie uns über das Kontaktformular oder per E-Mail Anfragen zukommen lassen, werden Ihre Angaben zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Ohne Ihre Einwilligung werden diese Daten nicht weitergegeben.
                    </p>
            <h3>4. Weitergabe von Daten</h3>
                <p style={{paddingLeft: '4%'}}>Eine Übermittlung Ihrer persönlichen Daten an Dritte findet nur in folgenden Fällen statt:</p>
                <div style={{paddingLeft: '7%'}}>
                    <p>-wenn Sie ausdrücklich eingewilligt haben,</p>
                    <p>-wenn die Weitergabe zur Vertragserfüllung erforderlich ist,</p>
                    <p>-wenn eine rechtliche Verpflichtung besteht oder</p>
                    <p>-wenn die Weitergabe zur Wahrung berechtigter Interessen erforderlich ist und kein Grund zur Annahme besteht, dass Sie ein überwiegendes schutzwürdiges Interesse an der Nichtweitergabe Ihrer Daten haben.</p>
                </div>
            <h3>5. Betroffenenrechte</h3>
                <h4 style={{paddingLeft: '4%'}}>Sie haben das Recht:</h4>
                    <div style={{paddingLeft: '7%'}}>
                        <p>-Auskunft über Ihre gespeicherten personenbezogenen Daten zu erhalten,</p>
                        <p>-die Berichtigung unrichtiger oder die Löschung Ihrer Daten zu verlangen,</p>
                        <p>-die Einschränkung der Verarbeitung Ihrer Daten zu verlangen,</p>
                        <p>-Widerspruch gegen die Verarbeitung Ihrer Daten einzulegen,</p>
                        <p>-Ihre Daten in einem gängigen Format zu erhalten (Datenübertragbarkeit).</p>
                    </div>
            <h3>6. Dauer der Speicherung</h3>
                <p style={{paddingLeft: '4%'}}>
                    Wir speichern Ihre personenbezogenen Daten nur solange, wie es zur Erfüllung der Zwecke erforderlich ist oder gesetzliche Aufbewahrungsfristen dies vorschreiben.
                </p>
            <h3>7. Aktualität und Änderung dieser Datenschutzerklärung</h3>
                <p style={{paddingLeft: '4%'}}>
                    Diese Datenschutzerklärung ist aktuell gültig und hat den Stand 28.03.2025. Wir behalten uns vor, die Datenschutzerklärung zu ändern, um sie an geänderte rechtliche Vorgaben oder technische Entwicklungen anzupassen.
                </p>
        </div>
      </div>


  );
};

export default Impressum;

