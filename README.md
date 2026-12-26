# FdM Belysning

Egen integration och lampkort för Home Assistant. Programmen körs i Home Assistant, inte i webbläsaren. Alla funktioner är avstängda från början. En installation kan hantera flera lampor, med ett separat program per entitet.

## Installation via Marknadsplatsen

För Home Assistant 2026.11 eller senare. Detta är inte en officiell integration. Kontrollera befintlig installation, säkerhetskopiera och prova först med en lampa. För gryning och skymning ska plats och tidszon i Home Assistant stämma för huset.

1. Öppna Inställningar → Marknadsplats → Lägg till från länk (Add from link). Ange GitHub-adressen till detta arkiv. Välj Integration om du får välja typ. Följ anvisningarna för GitHub-anslutning om det behövs.
2. Installera FdM Belysning och följ Home Assistants anvisning om omstart. Om en tidigare manuell installation finns, avbryt och kontrollera den innan du installerar.
3. Öppna Inställningar → Enheter och tjänster → Lägg till integration → FdM Belysning. Gör det en gång. Lampkortet laddas av själva integrationen. Ingen separat resurs krävs. Ladda om sidan efter att integrationen aktiverats.
4. Redigera din kontrollpanel. Lägg till ett nytt kort via Efter kort → Manuell. Använd följande YAML och ändra entiteten till din egen. Behåll det gamla kortet tills testet är klart.

```yaml
type: custom:fdm-belysning
entity: light.exempel
```

Kortet använder lampans namn om du inte anger ett eget med `name`. Tryck kort för att tända eller släcka. Håll in knappen i ungefär en halv sekund för inställningar.

## Test

Kontrollera att inga andra automationer styr testlampan under testet. Ställ in Nedräkning på 30 sekunder, aktivera den och tryck på Spara inställningar. Tänd med ett kort tryck och stäng appen. Lampan ska släckas efter 30 sekunder. Avaktivera och spara nedräkningen efter testet om du inte vill behålla den.

Teststatus: lokala kodkontroller och simuleringar. Installationen har inte verifierats i ett riktigt Home Assistant-system.

## Användning

• Programmet börjar avstängt, med alla dagar valda och tiderna på noll.
  Spara inställningar innan du använder pausbrytaren. Spara alltid efter
  ändringar av tider och regler. Pausbrytaren gäller direkt.
• Under Regler kan du välja en annan light, binary_sensor, switch eller
  input_boolean. Ett valt tillstånd måste övergå från av till på eller tvärtom.
  Maximalt 32 regler per lampa. Reglerna styr bara kortets egen lampa.
  Blanda inte regler som triggar varandra i en slinga mellan flera lampor.
• Paus gäller bara FdM-programmet för den här lampan. Den stoppar inte andra
  automationer i Home Assistant. Schemat hoppar över händelser under paus.
  Om du släcker under en paus avbryts den frysta nedräkningen.
  En lampa som tänds manuellt under paus startar ingen nedräkning.
• Programmet använder borgerlig gryning/skymning (6 grader), med
  justering i minuter. Om en solhändelse inte finns på ett visst datum
  uteblir den. Klockslag som saknas vid sommartidsbyte hoppas över.
• En nedräkning startar vid en övergång från av till på, inklusive en
  tändning från en annan automation. Om du aktiverar nedräkning när lampan
  redan är tänd börjar den när du sparar. Om HA är avstängt körs inga
  händelser. En nedräkning som löpte ut under avbrottet kan släcka vid start.
• För fler lampor: kopiera det nya kortet och ändra entity och name.
  Varje lampas program sparas separat. Två kort med samma entitets-ID
  visar samma program. Ändra inte entitets-ID på ett aktivt program utan
  att först stänga av och spara dess inställningar.
• För att ta bort styrningen räcker det inte att ta bort kortet. Stäng av alla program och spara före avinstallation. Ta bort korten och integrationen, avinstallera sedan projektet via Marknadsplatsen. Följ anvisningarna om omstart.
