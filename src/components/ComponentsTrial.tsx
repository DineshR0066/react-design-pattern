import { 
  Autocomplete,
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Avatar,
  Box,
  Select,
  TextField,
  Button,
  Badge,
  Backdrop,
  Rating,
  ButtonGroup,
  Checkbox,
  Chip,
  CircularProgress,
  Divider,
  Fab,
  RadioGroup,
  Radio,
  FormControl,
  FormLabel, 
  FormControlLabel,
  LinearProgress,
  MenuItem,
  InputLabel,
  Slider,
  Snackbar,
  Switch,
  Stack,
  Skeleton,
  ToggleButtonGroup,
  ToggleButton,
  Tooltip,
  Typography

} from '@mui/material'
import  AddIcon  from '@mui/icons-material/Add';
import FavoriteIcon from "@mui/icons-material/Favorite";
import FaceIcon from "@mui/icons-material/Face";
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';
import { useState} from 'react';

export function ComponentsTrial (){
  const option = [{"label": "movie"}, {"label": "cricket"}, {"label": "football"}, {"label": "hockey"}, {"label": "rugby"}, {"label": "tennis"}, {"label": "volleyball"}]
  const [age, setAge] = useState(10);
  const [open, setOpen] = useState(false);
  const handleClose = () => {
    setOpen(false);
  };
  const handleOpen = () => {
    setOpen(true);
  };
  const handleClick = () =>{
    alert('Button Clicked :)');
  }
  const handleSelectChange = (event ) => {
    setAge(event.target.value);
  }

  const temp = [
    {
      value: 0,
      label: "0C",
    },
    {
      value: 20,
      label: "20C",
    },
    {
      value: 40,
      label: "40C",
    },
    {
      value: 53,
      label: "53C",
    },
    {
      value: 79,
      label: "79C",
    },
    {
      value: 100,
      label: "100C",
    }

  ]

  return (
    <div> 
      <Autocomplete
        multiple
        limitTags = {2}
        options={option} 
        renderInput={(param)=> {return <TextField {...param} label="hobby" />}}
        sx= {{width: 500, margin: "20px auto"}}
      />
      <Divider/>
      <ButtonGroup sx = {{m: 3}}>
        <Button variant ="text" disabled onClick={handleClick}>text</Button>
        <Button variant="contained" onClick={handleClick}>text</Button>
        <Button variant="outlined" onClick={handleClick}>text</Button>
      </ButtonGroup>
      <ButtonGroup orientation = 'vertical' sx = {{m: 3}}>
        <Button variant="contained" onClick={handleClick}>Submit</Button>
        <Button variant="text" onClick={handleClick}>Submit</Button>
        <Button variant="outlined" onClick={handleClick}>Submit</Button>
      </ButtonGroup>

      <Checkbox defaultChecked  />
      <Checkbox disabled defaultChecked color="success" />
      <Checkbox disabled />

      <Fab sx = {{m: 3}} color = 'warning'><AddIcon/></Fab>

      <FormControl sx = {{m: 3}}>
        <FormLabel>
          comics
        </FormLabel>
        <RadioGroup>
          <FormControlLabel value="Marvel" control={<Radio/>} label= "Marvel"/>
          <FormControlLabel value="DC" control={<Radio/>} label = "DC"/>
        </RadioGroup>
      </FormControl>

      <FormControl sx = {{m: 3}}>
        <FormLabel>
          comics
        </FormLabel>
        <RadioGroup row>
          <FormControlLabel value="Marvel" control={<Radio/>} label= "Marvel"/>
          <FormControlLabel value="DC" control={<Radio/>} label = "DC"/>
        </RadioGroup>
      </FormControl>
      <Divider/>
      <Rating/>
      <Rating sx = {{m: 3}}
      icon ={<FavoriteIcon/>}
      emptyIcon ={<FavoriteBorderIcon/>}
      />
      <FormControl sx = {{m: 3}}> 
        <InputLabel>age</InputLabel>  
          <Select 
            value={age}
            label="age"
            onChange={handleSelectChange}
          >
            <MenuItem value={10}>Ten</MenuItem>
            <MenuItem value={20}>Twenty</MenuItem>
            <MenuItem value={30}>Thirty</MenuItem>

          </Select>
      </FormControl>
      <Divider/>
      <Slider size= "small" orientation="vertical" defaultValue= {70} sx= {{width: 3, height: 200, m: 3}}/>
      <Box >
        <Slider size= "small" defaultValue= {70} sx= {{width: 300, m: 3}}/>
        <Slider size= "small" defaultValue= {70} valueLabelDisplay="auto" sx= {{width: 300, m:3}}/>
        <Slider size= "small" defaultValue= {70} valueLabelDisplay="auto" sx= {{width: 300, m:3}} step={10} marks min={10} max= {100}/>
        <Slider size= "small" defaultValue= {70} valueLabelDisplay="on" sx= {{width: 300, m:3}} step={null} marks={temp} />
       
      </Box>
      <Switch/>
      <Switch defaultChecked size= "small"/>
      <FormControlLabel control={<Switch defaultChecked/>} label="label" labelPlacement= "bottom"/>

      <TextField required variant= "outlined" label="field"/>
      <TextField required variant= "filled" label="field"/>
      <TextField disabled variant= "standard" label="field" value= "value"/>
      <TextField required variant= "standard" label="field"/>

      <Divider/>
      
      <ToggleButtonGroup sx = {{m: 3}}>
        <ToggleButton value="left"> <AddIcon/> </ToggleButton>
        <ToggleButton value="right"> <FavoriteIcon/> </ToggleButton>
      </ToggleButtonGroup>

      <Avatar sx = {{m: 3}} src = "src/assets/image.png"/>

      <Badge badgeContent={23} color="warning" sx = {{m: 3}}><FavoriteIcon color="secondary"/></Badge>
      <Badge color="warning" sx = {{m: 3}} variant="dot" ><FavoriteIcon color="secondary"/></Badge>

      <Stack sx ={{width: 100}}>
        <Chip label="chip" onClick={handleClick}/>
        <Chip label="chip" variant="outlined"/>
        <Chip label="deletable" onDelete={()=>console.log("deleted")}/>
        <Chip icon ={<FaceIcon/>} label="icon"/>
      </Stack>

      <Tooltip title= "add" arrow>
        <Button variant="contained">
          <AddIcon/>
        </Button>
      </Tooltip>

      <Divider/>

      <Button onClick={handleOpen}>BACKDROP</Button>
      <Backdrop
        onClick={handleClose}
        open={open}
        >
          <CircularProgress/>
      </Backdrop>

      <CircularProgress />
      <LinearProgress/>
      <Skeleton animation="wave" sx={{height: 200, width: 300}}/>
      <Button onClick={handleOpen}>open snackbar</Button>
      <Snackbar
        open = {open}
        autoHideDuration={5000}
        onClose={handleClose}
        message= "This Snackbar will be dismissed in 5 seconds."
      />
      <Accordion >
        <AccordionSummary
        >
          <Typography component="span">Accordion 1</Typography>
        </AccordionSummary>
        <AccordionDetails>
          <Typography>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse
            malesuada lacus ex, sit amet blandit leo lobortis eget.
          </Typography>
        </AccordionDetails>
      </Accordion>
    </div>
  )

}