import { Body, Controller, Get, Post } from '@nestjs/common';
import { TasksService } from './tasks.service';
import { CreateTask } from './dto/createTask.dto';

@Controller('tasks')
export class TasksController{
    constructor(private readonly tasksservice: TasksService) {}

    @Get()
    findAll(){
        return this.tasksservice.findAll()
    }

    @Post()
    createTask(@Body() createTask : CreateTask){
        const completeBody= {task: createTask.task, deadline: createTask.date}
        this.tasksservice.createData(createTask.task, createTask.date)
        return completeBody;
    }
}
