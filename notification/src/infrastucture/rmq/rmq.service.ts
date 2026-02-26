import { Injectable, Logger } from '@nestjs/common';
import { RmqContext } from '@nestjs/microservices';

@Injectable()
export class RmqService {
    private readonly logger =  new Logger(RmqService.name);

    public ack(context: RmqContext) {
        const channel = context.getChannelRef();
        const msg = context.getMessage()
        const tag = msg?.fields?.deliveryTag;

        if(!tag) return;

        channel.ack(msg);    
    
        this.logger.debug(`Message (pattern: ${context.getPattern()}) with tag ${tag} acknowledged successfully.`);
    }

     public nack(context: RmqContext, requeue = false) {
        const channel = context.getChannelRef();
        const msg = context.getMessage()
        const tag = msg?.fields?.deliveryTag;

        if(!tag) return;

        channel.nack(msg, false, requeue);    
    
        this.logger.debug(`Message (pattern: ${context.getPattern()}) with tag ${tag} nacked successfully.`);
    }

}
