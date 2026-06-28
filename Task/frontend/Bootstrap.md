Navbar => Container => Mobile view (Brand , Toggle, Collapse) , Nav (Nav.link) => Button




<Navbar>
  <Container>

    Left Side
    <Navbar.Brand />

    Center

    <Nav>
      Links
    </Nav>

    Right Side

    <Button />

  </Container>
</Navbar>








expand="lg" className="bg-white shadow-sm py-3"

1. lg = larger screen , bg-white = backgroundColor: white , Shadow-sm = BoxShadow, py-3 = padding y axis 3( value )

<Container Fluid> 

2. Fluid = Full width , Space between 

 'fw-bold text-primary fs-2'

3. fw = font-weight : bold , text-primary : blue clr , fs-2 = Font size : 2 ( larger )

Navbar.Collapse = Click open , Close 

<Nav className="mx-auto">

4. mx = margin left + right ( center ) , me = left push , ms = right push 

 variant="primary"
 className="px-4 rounded-pill"

 5. variant = Colors in bootstrap , p = padding,  x = left + right , rounded-pill = border-radius: 50rem;



 --------------------------------------------------------------------

 Model : Pop up form ( paste before Navbar)

 1. show = (true = open , false = close ) , onHide = Closing function like Onclick,  Centered = Screen Center  

2. Model.Header closeButton = Close btn appear in header (X)

3. Model.Title = Header Text like H1

4. Body => All Fields 

5. Structure 


Model => 1. header 2. Body 3.Footer

Model => header => Title

Body => Form => Form.Group => 1. label 2. Control and excess (btn , div );








