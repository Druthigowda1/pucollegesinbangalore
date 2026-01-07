import { Button, Grid, Typography } from '@mui/material'
import React from 'react'

const Testing = () => {
    return (
        <Grid container
            sx={{
                backgroundColor: 'blue',
                p: '10px 30px',
                display: 'flex',
                flexDirection: 'row',
                alignItems: 'center'
            }}>

            <Grid item xs={12} md={3} sx={{ gap: 10 }}>
                <Typography color="white">Hello</Typography>
            </Grid>

            {/* Buttons container with spacing */}
            <Grid item xs={12} md={9} sx={{ display: 'flex', gap: '50px', alignItems: 'center', }}>
                <Button >Home</Button>
                <Button >About Us</Button>
                <Button >Contact Us</Button>
                <Button >Contact</Button>
                <Button >Phone Number</Button>
            </Grid>

        </Grid>
    )
}

export default Testing;
