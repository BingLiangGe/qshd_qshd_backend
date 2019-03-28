/**
 * Created by C:\Users\admin on 2019/03/27.
 */

import React, { Component } from 'react';
import { Button, Input, Select, Modal, message } from 'antd';


class IndexFilter extends Component {
    constructor(props, context) {
        super(props, context);
        this.state = {

        };
    }

    render() {
        const { add } = this.props;
        return (
            <div style={{ marginBottom: "20px", textAlign: "right" }}>
                <Button onClick={add}>新增协议</Button>
            </div>
        )
    }
}

export default IndexFilter;
