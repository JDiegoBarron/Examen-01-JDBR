import { Body, Controller, Delete, Get, Param, Post, Put } from '@nestjs/common';
import { ProvedoresService } from './provedores.service';
import { CreateProvedorDto } from './dto/create-provedor.dto';
import { Provedor } from './models/Provedor';

@Controller('provedores')
export class ProvedoresController {

    constructor(private provedorService: ProvedoresService){}

    @Post()
    create(@Body() nuevoProvedor:CreateProvedorDto): Provedor{
        return this.provedorService.createProvedor(nuevoProvedor);
    }

    @Get()
    getAll():Provedor[]{
        return this.provedorService.getAllProvedores();
    }

    @Get(":id")
    getOne(@Param('id') id: number): Provedor{
        return this.provedorService.getProvedorById(id);
    }

    @Put(':id')
    update(@Param('id') id: number, @Body() provedorActualizado: CreateProvedorDto): Provedor{
        return this.provedorService.updateProvedor(id, provedorActualizado);
    }

    @Delete(':id')
    delete(@Param('id') id: number): void{
        this.provedorService.deleteProvedor(id);
    }
}
