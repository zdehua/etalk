<template>
  <section :class="$style.backupStatus">
    <div :class="$style.backupStatusOptions">
      <div :class="$style.backupOptions">
        <div :class="$style.backupDetails">
          <div :class="$style.personalBackup">
            <div :class="$style.personalBackupDetails">
              <div :class="$style.dataBackup">
                <a :class="$style.a">个人资料</a>
                <div :class="$style.userBackup">
                  <div :class="$style.userDetails">
                    <div :class="$style.div" />
                    <div :class="$style.backupItems">
                      <div :class="$style.userName">
                        <div :class="$style.div1">亮亮</div>
                      </div>
                      <Component1 prop="/-17.svg" bT="编辑个人资料" />
                    </div>
                    <div :class="$style.backupItemsDetails">
                      <img :class="$style.icon" alt="" src="/2.svg" />
                      <div :class="$style.itemOptions">
                        <div :class="$style.itemOptionNames">
                          <div :class="$style.div2">昵称</div>
                          <div :class="$style.div3">亮亮</div>
                        </div>
                        <div :class="$style.itemOptionNames1">
                          <div :class="$style.div4">自我介绍</div>
                          <div :class="$style.div5">
                            我是一只阿拉斯加，我叫小托
                          </div>
                        </div>
                        <div :class="$style.itemOptionNames">
                          <div :class="$style.div4">手机号码</div>
                          <div :class="$style.div7">您还没有添加手机号码</div>
                        </div>
                        <div :class="$style.itemOptionNames1">
                          <div :class="$style.div8">第三方账号绑定</div>
                          <div :class="$style.div7">
                            您还没有绑定任何第三方账号
                          </div>
                        </div>
                      </div>
                      <div :class="$style.itemButtons">
                        <Component1
                          divWidth="unset"
                          prop="/-17-1.svg"
                          bT="编辑"
                          bTWidth="unset"
                          bTFlex="unset"
                          bTMinWidth="29px"
                        /><Component1
                          divWidth="unset"
                          prop="/-17-1.svg"
                          bT="编辑"
                          bTWidth="unset"
                          bTFlex="unset"
                          bTMinWidth="29px"
                        /><Component1
                          divWidth="unset"
                          prop="/-17-1.svg"
                          bT="添加"
                          bTWidth="unset"
                          bTFlex="unset"
                          bTMinWidth="29px"
                        /><Component1
                          divWidth="unset"
                          prop="/-17-1.svg"
                          bT="添加"
                          bTWidth="unset"
                          bTFlex="unset"
                          bTMinWidth="29px"
                        />
                      </div>
                    </div>
                  </div>
                  <div :class="$style.div10">
                    <div :class="$style.avatarShapes">
                      <div :class="$style.div11" />
                      <img
                        :class="$style.icon1"
                        loading="lazy"
                        alt=""
                        src="/-2@2x.png"
                      />
                      <div :class="$style.div12" />
                    </div>
                  </div>
                </div>
              </div>
              <div :class="$style.div13">密码</div>
              <Component1
                divWidth="unset"
                prop="/-17-5.svg"
                bT="更改密码"
                bTWidth="unset"
                bTFlex="unset"
                bTMinWidth="57px"
              />
            </div>
            <img :class="$style.icon2" loading="lazy" alt="" src="/-5-1.svg" />
          </div>
        </div>
        <img :class="$style.icon3" loading="lazy" alt="" src="/-31@2x.png" />
      </div>
      <div :class="$style.privacySettings">
        <h3 :class="$style.h3">隐私设置</h3>
        <DirectMessages prop="私信（是否允许非好友向您发送信息）" />
        <div :class="$style.friendRequests">
          <div :class="$style.div14">谁可以把您添加为好友</div>
          <div :class="$style.friendRequestDropdown">
            <Component2
              divPosition="absolute"
              divGap="20px"
              divTop="0px"
              divLeft="0px"
              divWidth="100%"
              prop="所有人"
              divWidth1="unset"
              divAlignSelf="unset"
              divMinWidth="49px"
            />
            <img :class="$style.icon4" loading="lazy" alt="" src="/-5-1.svg" />
          </div>
        </div>
      </div>
      <div :class="$style.voiceSettings">
        <div :class="$style.voiceSettingHeader">
          <h3 :class="$style.h31">语音设置</h3>
        </div>
        <div :class="$style.micInputParent">
          <DirectMessages
            directMessagesAlignSelf="unset"
            prop="选择麦克风"
            directMessagesFlex="1"
            directMessagesMinWidth="208px"
            divDisplay="inline-block"
            divMinWidth="61px"
          />
          <div :class="$style.volumeSlider">
            <div :class="$style.div15">麦克风输入音量</div>
            <img :class="$style.icon5" alt="" src="/-6.svg" />
          </div>
        </div>
        <div :class="$style.speakerDropdownParent">
          <div :class="$style.speakerDropdown">
            <DirectMessages
              directMessagesAlignSelf="stretch"
              prop="选择扬声器"
              directMessagesFlex="unset"
              directMessagesMinWidth="unset"
              divDisplay="inline-block"
              divMinWidth="61px"
            />
            <div :class="$style.microphoneTest">
              <div :class="$style.div16">麦克风测试</div>
              <div :class="$style.testButtonContainerParent">
                <div :class="$style.testButtonContainer">
                  <div :class="$style.testButtonWrapper">
                    <Component1
                      divWidth="unset"
                      prop="/-17-5.svg"
                      bT="检查一下"
                      bTWidth="unset"
                      bTFlex="unset"
                      bTMinWidth="57px"
                    />
                  </div>
                  <div :class="$style.soundVisualizer">
                    <div :class="$style.visualizerBars">
                      <img
                        :class="$style.icon6"
                        loading="lazy"
                        alt=""
                        src="/-4.svg"
                      />
                      <img :class="$style.icon6" alt="" src="/-4.svg" />
                      <img :class="$style.icon6" alt="" src="/-4.svg" />
                      <img :class="$style.icon6" alt="" src="/-4.svg" />
                      <img :class="$style.icon6" alt="" src="/-4.svg" />
                      <img :class="$style.icon6" alt="" src="/-4.svg" />
                      <img :class="$style.icon6" alt="" src="/-4.svg" />
                      <img :class="$style.icon6" alt="" src="/-4.svg" />
                      <img :class="$style.icon6" alt="" src="/-4.svg" />
                      <img :class="$style.icon6" alt="" src="/-4.svg" />
                      <img :class="$style.icon6" alt="" src="/-4.svg" />
                      <img :class="$style.icon6" alt="" src="/-4.svg" />
                      <img :class="$style.icon6" alt="" src="/-4.svg" />
                      <img :class="$style.icon6" alt="" src="/-4.svg" />
                      <img :class="$style.icon6" alt="" src="/-4.svg" />
                      <img :class="$style.icon6" alt="" src="/-4.svg" />
                      <img :class="$style.icon6" alt="" src="/-4.svg" />
                    </div>
                  </div>
                  <div :class="$style.activeBar">
                    <img :class="$style.icon23" alt="" src="/-4.svg" />
                  </div>
                </div>
                <div :class="$style.div17">声音</div>
              </div>
            </div>
          </div>
          <div :class="$style.speakerIcon">
            <img :class="$style.icon23" alt="" src="/-4.svg" />
          </div>
          <div :class="$style.inputVolumeControl">
            <div :class="$style.inputVolumeSlider">
              <div :class="$style.inputVolumeBar">
                <div :class="$style.div15">麦克风输入音量</div>
                <div :class="$style.inputVolumeBarGraphics">
                  <img :class="$style.icon25" alt="" src="/-32.svg" />
                  <img
                    :class="$style.icon26"
                    loading="lazy"
                    alt=""
                    src="/-4-1.svg"
                  />
                  <div :class="$style.div19" />
                </div>
              </div>
            </div>
            <div :class="$style.volumeLevelBars">
              <img :class="$style.icon27" alt="" src="/-4.svg" />
              <img :class="$style.icon27" alt="" src="/-4.svg" />
              <img :class="$style.icon27" alt="" src="/-4.svg" />
              <img :class="$style.icon27" alt="" src="/-4.svg" />
              <img :class="$style.icon27" alt="" src="/-4.svg" />
              <img :class="$style.icon27" alt="" src="/-4.svg" />
              <img :class="$style.icon27" alt="" src="/-4.svg" />
              <img :class="$style.icon27" alt="" src="/-4.svg" />
              <img :class="$style.icon27" alt="" src="/-4.svg" />
              <img :class="$style.icon27" alt="" src="/-4.svg" />
              <img :class="$style.icon27" alt="" src="/-4.svg" />
              <img :class="$style.icon27" alt="" src="/-4.svg" />
              <img :class="$style.icon27" alt="" src="/-4.svg" />
              <img :class="$style.icon27" alt="" src="/-4.svg" />
              <img :class="$style.icon27" alt="" src="/-4.svg" />
              <img :class="$style.icon27" alt="" src="/-4.svg" />
              <img :class="$style.icon27" alt="" src="/-4.svg" />
              <img :class="$style.icon27" alt="" src="/-4.svg" />
              <img :class="$style.icon27" alt="" src="/-4.svg" />
              <img :class="$style.icon27" alt="" src="/-4.svg" />
              <img :class="$style.icon27" alt="" src="/-4.svg" />
              <img :class="$style.icon27" alt="" src="/-4.svg" />
              <img :class="$style.icon27" alt="" src="/-4.svg" />
              <img :class="$style.icon27" alt="" src="/-4.svg" />
              <img :class="$style.icon27" alt="" src="/-4.svg" />
            </div>
          </div>
        </div>
        <div :class="$style.noiseSuppression">
          <img :class="$style.icon52" alt="" src="/-56.svg" />
          <div :class="$style.switchContainer">
            <img :class="$style.icon53" loading="lazy" alt="" src="/-8-5.svg" />
            <div :class="$style.labelContainer">
              <div :class="$style.ai">AI降噪</div>
              <div :class="$style.toggleContainer"><Icon1 /></div>
            </div>
          </div>
          <div :class="$style.switchContainer1">
            <img :class="$style.icon54" loading="lazy" alt="" src="/-8-5.svg" />
            <div :class="$style.labelContainer">
              <div :class="$style.div20">回声消除</div>
              <div :class="$style.toggleContainer"><Icon2 /></div>
            </div>
          </div>
          <div :class="$style.microphoneBoost">
            <div :class="$style.div21">麦克风增强</div>
            <div :class="$style.boostToggle"><Icon2 /></div>
          </div>
        </div>
      </div>
      <img :class="$style.icon55" loading="lazy" alt="" src="/-5-1.svg" />
      <div :class="$style.appearance">
        <h3 :class="$style.h32">外观设置</h3>
        <div :class="$style.theme">
          <div :class="$style.div22">切换主题模式</div>
          <div :class="$style.themeOptions">
            <img :class="$style.icon56" loading="lazy" alt="" src="/-5-3.svg" />
            <img :class="$style.icon56" loading="lazy" alt="" src="/-4-2.svg" />
          </div>
        </div>
      </div>
      <img :class="$style.icon55" loading="lazy" alt="" src="/-5-1.svg" />
      <div :class="$style.notifications">
        <h3 :class="$style.h32">通知设置</h3>
        <div :class="$style.notificationSettings">
          <div :class="$style.notificationToggles">
            <img :class="$style.icon59" alt="" src="/-62.svg" />
            <img :class="$style.icon60" loading="lazy" alt="" src="/-8-5.svg" />
            <img :class="$style.icon60" loading="lazy" alt="" src="/-8-5.svg" />
            <img :class="$style.icon60" loading="lazy" alt="" src="/-8-5.svg" />
          </div>
          <div :class="$style.soundToggle">
            <img :class="$style.icon63" alt="" src="/-59.svg" />
            <img :class="$style.icon64" loading="lazy" alt="" src="/-8-5.svg" />
          </div>
          <div :class="$style.messageNotifications" data-acc-group>
            <div :class="$style.notificationOptions">
              <div :class="$style.div23">通知状态</div>
              <div
                :class="$style.optionContainer"
                data-acc-item
                data-acc-header
                data-acc-original
                @click="onAccordionHeaderClick"
              >
                <div :class="$style.container">
                  <div :class="$style.div24">消息提示</div>
                  <div :class="$style.toggleContainer"><Icon1 /></div>
                </div>
              </div>
              <div
                :class="$style.accordionItemMock"
                data-acc-item
                data-acc-open
                @click="onAccordionHeaderClick"
              >
                <div
                  :class="$style.frame102Open"
                  data-acc-header
                  @click="onAccordionHeaderClick($event)"
                >
                  <div :class="$style.div24">消息提示</div>
                  <div :class="$style.toggleContainer">
                    <div :class="$style.group">
                      <div :class="$style.div26" />
                      <Icon2 />
                    </div>
                  </div>
                  <div :class="$style.accordionContent" />
                </div>
                <div :class="$style.accordionContent1" data-acc-content>
                  <div :class="$style.accordionContentWrap">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Suspendisse malesuada lacus ex, sit amet blandit leo
                    lobortis eget.
                  </div>
                </div>
              </div>
              <div
                :class="$style.optionContainer"
                data-acc-item
                data-acc-header
                data-acc-original
                @click="onAccordionHeaderClick"
              >
                <div :class="$style.container">
                  <div :class="$style.div24">私信通知</div>
                  <div :class="$style.toggleContainer"><Icon2 /></div>
                </div>
              </div>
              <div
                :class="$style.accordionItemMock"
                data-acc-item
                data-acc-open
                @click="onAccordionHeaderClick"
              >
                <div
                  :class="$style.frame102Open"
                  data-acc-header
                  @click="onAccordionHeaderClick($event)"
                >
                  <div :class="$style.div24">私信通知</div>
                  <div :class="$style.toggleContainer">
                    <div :class="$style.group">
                      <div :class="$style.div26" />
                      <Icon2 />
                    </div>
                  </div>
                  <div :class="$style.accordionContent" />
                </div>
                <div :class="$style.accordionContent1" data-acc-content>
                  <div :class="$style.accordionContentWrap">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Suspendisse malesuada lacus ex, sit amet blandit leo
                    lobortis eget.
                  </div>
                </div>
              </div>
            </div>
            <div :class="$style.soundEffects">
              <div :class="$style.div23">语音音效</div>
              <div
                :class="$style.channelEntry"
                data-acc-item
                data-acc-header
                data-acc-original
                @click="onAccordionHeaderClick"
              >
                <div :class="$style.entrySound">
                  <div :class="$style.div31">进入频道音效</div>
                  <div :class="$style.toggleContainer"><Icon2 /></div>
                </div>
              </div>
              <div
                :class="$style.accordionItemMock"
                data-acc-item
                data-acc-open
                @click="onAccordionHeaderClick"
              >
                <div
                  :class="$style.frame102Open"
                  data-acc-header
                  @click="onAccordionHeaderClick($event)"
                >
                  <div :class="$style.div31">进入频道音效</div>
                  <div :class="$style.toggleContainer">
                    <div :class="$style.group">
                      <div :class="$style.div26" />
                      <Icon2 />
                    </div>
                  </div>
                  <div :class="$style.accordionContent" />
                </div>
                <div :class="$style.accordionContent1" data-acc-content>
                  <div :class="$style.accordionContentWrap">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Suspendisse malesuada lacus ex, sit amet blandit leo
                    lobortis eget.
                  </div>
                </div>
              </div>
              <div
                :class="$style.soundEffectOptions"
                data-acc-item
                data-acc-header
                data-acc-original
                @click="onAccordionHeaderClick"
              >
                <div :class="$style.entrySound">
                  <div :class="$style.div31">退出频道音效</div>
                  <div :class="$style.toggleContainer">
                    <div :class="$style.group">
                      <div :class="$style.div26" />
                      <Icon2 />
                    </div>
                  </div>
                </div>
              </div>
              <div
                :class="$style.accordionItemMock"
                data-acc-item
                data-acc-open
                @click="onAccordionHeaderClick"
              >
                <div
                  :class="$style.frame102Open"
                  data-acc-header
                  @click="onAccordionHeaderClick($event)"
                >
                  <div :class="$style.div31">退出频道音效</div>
                  <div :class="$style.toggleContainer">
                    <div :class="$style.group">
                      <div :class="$style.div26" />
                      <Icon2 />
                    </div>
                  </div>
                  <div :class="$style.accordionContent" />
                </div>
                <div :class="$style.accordionContent1" data-acc-content>
                  <div :class="$style.accordionContentWrap">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Suspendisse malesuada lacus ex, sit amet blandit leo
                    lobortis eget.
                  </div>
                </div>
              </div>
              <div
                :class="$style.optionContainer"
                data-acc-item
                data-acc-header
                data-acc-original
                @click="onAccordionHeaderClick"
              >
                <div :class="$style.entrySound">
                  <div :class="$style.div31">他人进入频道</div>
                  <div :class="$style.toggleContainer">
                    <div :class="$style.group">
                      <div :class="$style.div26" />
                      <Icon2 />
                    </div>
                  </div>
                </div>
              </div>
              <div
                :class="$style.accordionItemMock"
                data-acc-item
                data-acc-open
                @click="onAccordionHeaderClick"
              >
                <div
                  :class="$style.frame102Open"
                  data-acc-header
                  @click="onAccordionHeaderClick($event)"
                >
                  <div :class="$style.div31">他人进入频道</div>
                  <div :class="$style.toggleContainer">
                    <div :class="$style.group">
                      <div :class="$style.div26" />
                      <Icon2 />
                    </div>
                  </div>
                  <div :class="$style.accordionContent" />
                </div>
                <div :class="$style.accordionContent1" data-acc-content>
                  <div :class="$style.accordionContentWrap">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Suspendisse malesuada lacus ex, sit amet blandit leo
                    lobortis eget.
                  </div>
                </div>
              </div>
            </div>
            <div
              :class="$style.leaveChannel"
              data-acc-item
              data-acc-header
              data-acc-original
              @click="onAccordionHeaderClick"
            >
              <div :class="$style.div31">他人离开频道</div>
              <div :class="$style.toggleContainer">
                <div :class="$style.group">
                  <div :class="$style.div26" />
                  <Icon2 />
                </div>
              </div>
            </div>
            <div
              :class="$style.accordionItemMock"
              data-acc-item
              data-acc-open
              @click="onAccordionHeaderClick"
            >
              <div
                :class="$style.frame102Open5"
                data-acc-header
                @click="onAccordionHeaderClick($event)"
              >
                <div :class="$style.div31">他人离开频道</div>
                <div :class="$style.toggleContainer">
                  <div :class="$style.group">
                    <div :class="$style.div26" />
                    <Icon2 />
                  </div>
                </div>
                <div :class="$style.accordionContent" />
              </div>
              <div :class="$style.accordionContent11" data-acc-content>
                <div :class="$style.accordionContentWrap">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                  Suspendisse malesuada lacus ex, sit amet blandit leo lobortis
                  eget.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <img :class="$style.icon55" loading="lazy" alt="" src="/-5-1.svg" />
      <div :class="$style.updatesParent">
        <div :class="$style.updatesContent">
          <h3 :class="$style.h34">更新记录</h3>
          <div :class="$style.div46">版本更新记录，记录着我们的成长</div>
        </div>
        <div :class="$style.updateItemParent">
          <img :class="$style.icon66" alt="" src="/-67.svg" />
          <div :class="$style.updateItemContent">
            <div :class="$style.microphoneTest">
              <div :class="$style.v10">2024.12.01更新记录（v1.0.1）</div>
              <div :class="$style.updateItemBody">
                <div :class="$style.div47">功能新增：</div>
                <div :class="$style.updateItemFeatures">
                  <div :class="$style.updateItemFeaturesColumns">
                    <div :class="$style.updateItemFeaturesColumnsR">
                      <div :class="$style.div48" />
                    </div>
                    <div :class="$style.div49">描述新增功能</div>
                  </div>
                  <div :class="$style.updateItemFeaturesColumns">
                    <div :class="$style.updateItemFeaturesColumnsR">
                      <div :class="$style.div48" />
                    </div>
                    <div :class="$style.div49">描述新增功能</div>
                  </div>
                </div>
                <div :class="$style.div47">功能优化：</div>
                <div :class="$style.updateItemFeatures">
                  <div :class="$style.updateItemFeaturesColumns">
                    <div :class="$style.updateItemFeaturesColumnsR">
                      <div :class="$style.div48" />
                    </div>
                    <div :class="$style.ui">升级UI样式</div>
                  </div>
                  <div :class="$style.updateItemFeaturesColumns">
                    <div :class="$style.updateItemFeaturesColumnsR">
                      <div :class="$style.div48" />
                    </div>
                    <div :class="$style.div55">优化布局</div>
                  </div>
                </div>
                <div :class="$style.div47">问题修复：</div>
                <div :class="$style.updateItemFeatures">
                  <div :class="$style.updateItemFeaturesColumns">
                    <div :class="$style.updateItemFeaturesColumnsR">
                      <div :class="$style.div48" />
                    </div>
                    <div :class="$style.div58">修复了一些已知问题</div>
                  </div>
                  <div :class="$style.updateItemFeaturesColumns">
                    <div :class="$style.updateItemFeaturesColumnsR">
                      <div :class="$style.div48" />
                    </div>
                    <div :class="$style.div55">内容描述</div>
                  </div>
                </div>
              </div>
            </div>
            <div :class="$style.microphoneTest">
              <div :class="$style.v10">2024.11.15更新记录（v1.0.0）</div>
              <div :class="$style.updateItemBody">
                <div :class="$style.div47">功能新增：</div>
                <div :class="$style.frameParent3">
                  <div :class="$style.updateItemFeaturesColumnsR">
                    <div :class="$style.div48" />
                  </div>
                  <div :class="$style.div49">描述新增功能</div>
                </div>
              </div>
            </div>
          </div>
          <div :class="$style.updatesScrollbar"><Component3 /></div>
        </div>
      </div>
      <img :class="$style.icon55" loading="lazy" alt="" src="/-5-1.svg" />
      <div :class="$style.helpFeedbackParent">
        <h3 :class="$style.h35">帮助与反馈</h3>
        <div :class="$style.helpFeedbackContent">
          <div :class="$style.div64">客服中心</div>
          <Component1
            divWidth="unset"
            prop="/-17-5.svg"
            bT="在线客服"
            bTWidth="unset"
            bTFlex="unset"
            bTMinWidth="57px"
          />
          <div :class="$style.div65">联系电话：12345678901</div>
          <div :class="$style.div66">工作时间：9:00 — 18:00</div>
        </div>
      </div>
      <div :class="$style.helpCenterParent">
        <div :class="$style.div67">帮助中心</div>
        <Component1
          divWidth="unset"
          prop="/-17-5.svg"
          bT="帮助中心"
          bTWidth="unset"
          bTFlex="unset"
          bTMinWidth="57px"
        />
      </div>
    </div>
  </section>
</template>
<script>
  import { defineComponent } from "vue";
  import Component1 from "./Component1.vue";
  import DirectMessages from "./DirectMessages.vue";
  import Component2 from "./Component2.vue";
  import Icon1 from "./Icon1.vue";
  import Icon2 from "./Icon2.vue";
  import Component3 from "./Component3.vue";

  export default defineComponent({
    name: "BackupStatus",
    components: {
      Component1,
      DirectMessages,
      Component2,
      Icon1,
      Icon2,
      Component3,
    },
    methods: {
      onAccordionHeaderClick(event) {
        const element = event.target;

        const accItem = element.closest("[data-acc-item]") || element;
        const accContent = accItem.querySelector("[data-acc-content]");
        const isOpen = accItem.hasAttribute("data-acc-open");
        const nextOuterSibling =
          accItem?.nextElementSibling ||
          accItem?.parentElement?.nextElementSibling;
        const prevOuterSibling =
          accItem?.previousElementSibling ||
          accItem?.parentElement?.previousElementSibling;
        const siblingContainerAccItem = accItem?.hasAttribute(
          "data-acc-original"
        )
          ? accItem?.nextElementSibling ||
            nextOuterSibling?.querySelector("[data-acc-item]") ||
            nextOuterSibling
          : accItem?.previousElementSibling ||
            prevOuterSibling?.querySelector("[data-acc-item]") ||
            prevOuterSibling;
        const siblingAccItem =
          siblingContainerAccItem?.querySelector("[data-acc-item]") ||
          siblingContainerAccItem;

        if (!siblingAccItem) return;
        const originalDisplay = "flex";
        const siblingDisplay = "flex";

        const openStyleObject = {
          "grid-template-rows": "1fr",
        };
        const closeStyleObject = {
          "padding-top": "0px",
          "padding-bottom": "0px",
          "margin-bottom": "0px",
          "margin-top": "0px",
          "grid-template-rows": "0fr",
        };

        function applyStyles(element, styleObject) {
          Object.assign(element.style, styleObject);
        }

        function removeStyles(element, styleObject) {
          Object.keys(styleObject).forEach((key) => {
            element?.style.removeProperty(key);
          });
        }

        if (isOpen) {
          removeStyles(accContent, openStyleObject);
          applyStyles(accContent, closeStyleObject);

          setTimeout(() => {
            if (accItem) {
              accItem.style.display = "none";
              siblingAccItem.style.display = siblingDisplay;
            }
          }, 100);
        } else {
          if (accItem) {
            accItem.style.display = "none";
            siblingAccItem.style.display = originalDisplay;
          }
          const siblingAccContent =
            siblingAccItem?.querySelector("[data-acc-content]");
          setTimeout(() => {
            removeStyles(siblingAccContent, closeStyleObject);
            applyStyles(siblingAccContent, openStyleObject);
          }, 1);
        }
      },
    },
  });
</script>
<style module>
  .a {
    text-decoration: none;
    width: 81px;
    height: 28px;
    position: relative;
    font-weight: 600;
    color: inherit;
    display: inline-block;
    flex-shrink: 0;
    z-index: 1;
  }
  .div {
    width: 660px;
    height: 400px;
    position: relative;
    border-radius: var(--br-base);
    background-color: var(--color-gray-200);
    display: none;
    max-width: 100%;
  }
  .div1 {
    width: 37px;
    height: 25px;
    position: relative;
    font-weight: 600;
    display: inline-block;
    flex-shrink: 0;
    z-index: 2;
  }
  .userName {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    padding: var(--padding-11xs) 0px 0px;
  }
  .backupItems {
    width: 510px;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--gap-xl);
    max-width: 100%;
  }
  .icon {
    height: 300px;
    width: 620px;
    position: relative;
    border-radius: var(--br-5xs);
    display: none;
    max-width: 100%;
  }
  .div2 {
    position: relative;
    display: inline-block;
    min-width: 25px;
    z-index: 3;
  }
  .div3 {
    position: relative;
    font-size: var(--font-size-base);
    color: var(--color-white);
    display: inline-block;
    min-width: 33px;
    z-index: 3;
  }
  .itemOptionNames {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-3xs);
  }
  .div4 {
    position: relative;
    display: inline-block;
    min-width: 49px;
    z-index: 3;
  }
  .div5 {
    position: relative;
    font-size: var(--font-size-base);
    color: var(--color-white);
    z-index: 3;
  }
  .itemOptionNames1 {
    align-self: stretch;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-3xs);
  }
  .div7 {
    position: relative;
    font-size: var(--font-size-base);
    color: var(--color-gray-100);
    z-index: 3;
  }
  .div8 {
    position: relative;
    display: inline-block;
    min-width: 85px;
    z-index: 3;
  }
  .itemOptions {
    width: 208px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-7xl);
  }
  .itemButtons {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-24xl);
  }
  .backupItemsDetails {
    align-self: stretch;
    border-radius: var(--br-5xs);
    background-color: var(--color-darkslategray-300);
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: space-between;
    padding: var(--padding-xl) var(--padding-xl) var(--padding-3xl);
    box-sizing: border-box;
    max-width: 100%;
    gap: var(--gap-xl);
    z-index: 2;
    font-size: var(--font-size-xs);
    color: var(--color-darkgray);
    font-family: var(--font-abel);
  }
  .userDetails {
    position: absolute;
    top: 30px;
    left: 0px;
    border-radius: var(--br-base);
    background-color: var(--color-gray-200);
    width: 100%;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    justify-content: flex-start;
    padding: var(--padding-base) var(--padding-xl) var(--padding-xl);
    box-sizing: border-box;
    gap: var(--gap-17xl);
    max-width: 100%;
    z-index: 1;
  }
  .div11 {
    position: absolute;
    top: 0px;
    left: 0px;
    border-radius: 50%;
    background-color: var(--color-gray-300);
    width: 100%;
    height: 100%;
  }
  .icon1 {
    position: absolute;
    width: calc(100% - 10px);
    top: 5px;
    right: 5px;
    left: 5px;
    border-radius: var(--br-21xl);
    max-width: 100%;
    overflow: hidden;
    height: 80px;
    object-fit: cover;
    z-index: 1;
  }
  .div12 {
    position: absolute;
    top: 67px;
    left: 67px;
    border-radius: 50%;
    background-color: var(--color-limegreen);
    border: 0px solid var(--color-gray-300);
    box-sizing: border-box;
    width: 25px;
    height: 25px;
    z-index: 3;
  }
  .avatarShapes {
    height: 90px;
    flex: 1;
    position: relative;
  }
  .div10 {
    position: absolute;
    top: 0px;
    left: 30px;
    width: 90px;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    z-index: 2;
  }
  .userBackup {
    align-self: stretch;
    height: 430px;
    position: relative;
    max-width: 100%;
    font-size: var(--font-size-lg);
  }
  .dataBackup {
    align-self: stretch;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-xl);
    max-width: 100%;
  }
  .div13 {
    position: relative;
    font-size: var(--font-size-xs);
    font-family: var(--font-abel);
    color: var(--color-darkgray);
    display: inline-block;
    min-width: 25px;
    z-index: 1;
  }
  .personalBackupDetails {
    align-self: stretch;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-4xl);
    max-width: 100%;
  }
  .icon2 {
    align-self: stretch;
    position: relative;
    border-radius: var(--br-9xs);
    max-width: 100%;
    overflow: hidden;
    max-height: 100%;
    z-index: 1;
  }
  .personalBackup {
    align-self: stretch;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-21xl);
    max-width: 100%;
  }
  .backupDetails {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    padding: var(--padding-9xs) 0px 0px;
    box-sizing: border-box;
    min-width: 429px;
    max-width: 100%;
  }
  .icon3 {
    height: 36px;
    width: 36px;
    position: relative;
    object-fit: cover;
    z-index: 1;
  }
  .backupOptions {
    align-self: stretch;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    flex-wrap: wrap;
    align-content: flex-start;
    gap: var(--gap-21xl);
    max-width: 100%;
  }
  .h3 {
    margin: 0;
    width: 81px;
    height: 28px;
    position: relative;
    font-size: var(--font-size-xl);
    font-weight: 600;
    font-family: var(--font-abeezee);
    color: var(--color-white);
    display: inline-block;
    flex-shrink: 0;
    z-index: 1;
  }
  .div14 {
    position: relative;
    display: inline-block;
    min-width: 121px;
    z-index: 1;
  }
  .icon4 {
    position: absolute;
    top: 80px;
    left: 0px;
    border-radius: var(--br-9xs);
    width: 660px;
    height: 1px;
    z-index: 1;
  }
  .friendRequestDropdown {
    align-self: stretch;
    height: 81px;
    position: relative;
    max-width: 100%;
  }
  .friendRequests {
    align-self: stretch;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-sm);
    max-width: 100%;
  }
  .privacySettings {
    width: 660px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-3xl);
    max-width: 100%;
    font-size: var(--font-size-xs);
    color: var(--color-darkgray);
    font-family: var(--font-abel);
  }
  .h31 {
    margin: 0;
    align-self: stretch;
    flex: 1;
    position: relative;
    font-size: inherit;
    font-weight: 600;
    font-family: inherit;
    flex-shrink: 0;
    z-index: 1;
  }
  .voiceSettingHeader {
    width: 80px;
    height: 34px;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 0px 0px var(--padding-7xs);
    box-sizing: border-box;
    font-size: var(--font-size-xl);
    font-family: var(--font-abeezee);
  }
  .div15 {
    position: relative;
    display: inline-block;
    min-width: 85px;
    z-index: 1;
  }
  .icon5 {
    align-self: stretch;
    height: 14px;
    position: relative;
    max-width: 100%;
    overflow: hidden;
    flex-shrink: 0;
    z-index: 1;
  }
  .volumeSlider {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-8xl);
    min-width: 208px;
  }
  .micInputParent {
    align-self: stretch;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    flex-wrap: wrap;
    align-content: flex-start;
    padding: 0px 0px var(--padding-3xs);
    gap: var(--gap-xl);
    color: var(--color-darkgray);
  }
  .div16 {
    position: relative;
    display: inline-block;
    min-width: 61px;
    z-index: 1;
  }
  .testButtonWrapper {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 0px var(--padding-xs) 0px 0px;
  }
  .icon6 {
    align-self: stretch;
    width: 5px;
    position: relative;
    border-radius: var(--br-5xs);
    max-height: 100%;
    min-height: 20px;
    z-index: 1;
  }
  .visualizerBars {
    align-self: stretch;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-5xs);
  }
  .soundVisualizer {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    padding: var(--padding-9xs) 0px 0px;
    box-sizing: border-box;
    min-width: 209px;
  }
  .icon23 {
    width: 5px;
    height: 20px;
    position: relative;
    border-radius: var(--br-5xs);
    z-index: 1;
  }
  .activeBar {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    padding: var(--padding-9xs) 0px 0px;
  }
  .testButtonContainer {
    align-self: stretch;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-5xs);
  }
  .div17 {
    position: relative;
    display: inline-block;
    min-width: 25px;
    z-index: 1;
  }
  .testButtonContainerParent {
    align-self: stretch;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-5xl);
  }
  .microphoneTest {
    align-self: stretch;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-sm);
  }
  .speakerDropdown {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-5xl);
    min-width: 210px;
    max-width: 100%;
  }
  .speakerIcon {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    padding: var(--padding-107xl) 0px 0px;
  }
  .icon25 {
    align-self: stretch;
    width: 320px;
    position: relative;
    border-radius: var(--br-5xs);
    max-height: 100%;
    display: none;
    min-height: 8px;
    z-index: 0;
  }
  .icon26 {
    height: 8px;
    width: 282px;
    position: relative;
    border-radius: var(--br-5xs);
    z-index: 2;
  }
  .div19 {
    height: 22px;
    width: 22px;
    position: absolute;
    margin: 0 !important;
    top: calc(50% - 7px);
    right: 23px;
    border-radius: 50%;
    background-color: var(--color-royalblue);
    border: 0px solid var(--color-white);
    box-sizing: border-box;
    z-index: 3;
  }
  .inputVolumeBarGraphics {
    align-self: stretch;
    border-radius: var(--br-5xs);
    background-color: var(--color-darkslategray-100);
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 0px var(--padding-19xl) 0px 0px;
    position: relative;
    z-index: 1;
  }
  .inputVolumeBar {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-11xl);
  }
  .inputVolumeSlider {
    align-self: stretch;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-end;
    padding: 0px var(--padding-12xs) 0px 0px;
  }
  .icon27 {
    align-self: stretch;
    width: 5px;
    position: relative;
    border-radius: var(--br-5xs);
    max-height: 100%;
    min-height: 20px;
    z-index: 1;
  }
  .volumeLevelBars {
    align-self: stretch;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: center;
    gap: var(--gap-5xs);
  }
  .inputVolumeControl {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    justify-content: flex-start;
    gap: var(--gap-54xl);
    min-width: 209px;
    max-width: 100%;
  }
  .speakerDropdownParent {
    align-self: stretch;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    flex-wrap: wrap;
    align-content: flex-start;
    gap: var(--gap-7xs);
    max-width: 100%;
    color: var(--color-darkgray);
  }
  .icon52 {
    width: 660px;
    height: 163px;
    position: relative;
    border-radius: var(--br-3xs);
    display: none;
    max-width: 100%;
  }
  .icon53 {
    position: absolute;
    top: 38px;
    left: 0px;
    border-radius: var(--br-9xs);
    width: 628px;
    height: 1px;
    z-index: 2;
  }
  .ai {
    position: relative;
    display: inline-block;
    min-width: 44px;
    flex-shrink: 0;
    z-index: 2;
  }
  .toggleContainer {
    height: 21px;
    width: 40px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    padding: var(--padding-12xs) 0px 0px;
    box-sizing: border-box;
  }
  .labelContainer {
    position: absolute;
    top: 0px;
    left: 0px;
    width: 100%;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--gap-xl);
    max-width: 100%;
  }
  .switchContainer {
    align-self: stretch;
    height: 39px;
    position: relative;
    max-width: 100%;
  }
  .icon54 {
    position: absolute;
    top: 37px;
    left: 0px;
    border-radius: var(--br-9xs);
    width: 628px;
    height: 1px;
    z-index: 2;
  }
  .div20 {
    position: relative;
    display: inline-block;
    min-width: 65px;
    flex-shrink: 0;
    z-index: 2;
  }
  .switchContainer1 {
    align-self: stretch;
    height: 38px;
    position: relative;
    max-width: 100%;
  }
  .div21 {
    position: relative;
    display: inline-block;
    min-width: 81px;
    z-index: 2;
  }
  .boostToggle {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    padding: var(--padding-12xs) 0px 0px;
  }
  .microphoneBoost {
    align-self: stretch;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: space-between;
    gap: var(--gap-xl);
  }
  .noiseSuppression {
    align-self: stretch;
    border-radius: var(--br-3xs);
    background-color: var(--color-darkslategray-300);
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    padding: var(--padding-base) var(--padding-base) var(--padding-mid);
    box-sizing: border-box;
    gap: var(--gap-base);
    max-width: 100%;
    z-index: 1;
    font-size: var(--font-size-base);
  }
  .voiceSettings {
    width: 661px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-sm);
    max-width: 100%;
    font-size: var(--font-size-xs);
    font-family: var(--font-abel);
  }
  .icon55 {
    width: 660px;
    position: relative;
    border-radius: var(--br-9xs);
    max-height: 100%;
    max-width: 100%;
    z-index: 1;
  }
  .h32 {
    margin: 0;
    width: 81px;
    height: 28px;
    position: relative;
    font-size: inherit;
    font-weight: 600;
    font-family: inherit;
    display: inline-block;
    flex-shrink: 0;
    z-index: 1;
  }
  .div22 {
    position: relative;
    display: inline-block;
    min-width: 73px;
    z-index: 1;
  }
  .icon56 {
    align-self: stretch;
    flex: 1;
    position: relative;
    max-width: 100%;
    overflow: hidden;
    max-height: 100%;
    min-width: 117px;
    min-height: 90px;
    z-index: 1;
  }
  .themeOptions {
    align-self: stretch;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    flex-wrap: wrap;
    align-content: flex-start;
    gap: var(--gap-xl);
  }
  .theme {
    align-self: stretch;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-sm);
    font-size: var(--font-size-xs);
    color: var(--color-darkgray);
    font-family: var(--font-abel);
  }
  .appearance {
    width: 380px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-xl);
    max-width: 100%;
  }
  .icon59 {
    width: 660px;
    height: 218px;
    position: relative;
    border-radius: var(--br-3xs);
    display: none;
    max-width: 100%;
  }
  .icon60 {
    align-self: stretch;
    position: relative;
    border-radius: var(--br-9xs);
    max-width: 100%;
    overflow: hidden;
    max-height: 100%;
    z-index: 2;
  }
  .notificationToggles {
    position: absolute;
    top: 194px;
    left: 0px;
    border-radius: var(--br-3xs);
    background-color: var(--color-darkslategray-300);
    width: 660px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    padding: var(--padding-35xl) var(--padding-base);
    box-sizing: border-box;
    gap: var(--gap-34xl-5);
    max-width: 100%;
    z-index: 1;
  }
  .icon63 {
    height: 109px;
    width: 660px;
    position: relative;
    border-radius: var(--br-3xs);
    display: none;
    max-width: 100%;
  }
  .icon64 {
    flex: 1;
    position: relative;
    border-radius: var(--br-9xs);
    max-width: 100%;
    overflow: hidden;
    max-height: 100%;
    z-index: 2;
  }
  .soundToggle {
    position: absolute;
    top: 32px;
    left: 0px;
    border-radius: var(--br-3xs);
    background-color: var(--color-darkslategray-300);
    width: 660px;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    padding: var(--padding-35xl) var(--padding-base);
    box-sizing: border-box;
    max-width: 100%;
    z-index: 1;
  }
  .div23 {
    width: 49px;
    height: 15px;
    position: relative;
    font-size: var(--font-size-xs);
    color: var(--color-darkgray);
    display: inline-block;
    flex-shrink: 0;
    z-index: 1;
  }
  .div24 {
    height: 20px;
    width: 65px;
    position: relative;
    display: inline-block;
    flex-shrink: 0;
    z-index: 2;
  }
  .optionContainer {
    width: 644px;
    height: 21px;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 0px 0px 0px var(--padding-base);
    box-sizing: border-box;
    transition-property: all;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 150ms;
    cursor: pointer;
  }
  .div26 {
    width: 40px;
    position: relative;
    border-radius: var(--br-2xs);
    background-color: var(--color-darkslategray-200);
    border: 2px solid var(--color-darkgray);
    box-sizing: border-box;
    height: 20px;
    display: none;
  }
  .group {
    width: 40px;
    height: 20px;
    border-radius: var(--br-2xs);
    background-color: var(--color-darkslategray-200);
    border: 2px solid var(--color-darkgray);
    box-sizing: border-box;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    z-index: 2;
  }
  .accordionContent {
    position: relative;
    color: transparent;
    display: none;
  }
  .frame102Open {
    width: 628px;
    height: 21px;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    cursor: pointer;
  }
  .accordionContentWrap {
    transition-property: all;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 150ms;
    overflow: hidden;
  }
  .accordionContent1 {
    width: 628px;
    display: grid;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    cursor: default;
    grid-template-rows: 0fr;
    transition-property: all;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 150ms;
  }
  .accordionContent1.accordion__open {
    grid-template-rows: 1fr;
  }
  .accordionContent1.accordion__close {
    grid-template-rows: 0fr;
  }
  .accordionItemMock {
    width: 628px;
    display: none;
    flex-direction: column;
  }
  .container {
    height: 21px;
    width: 628px;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-505xl);
  }
  .notificationOptions {
    width: 644px;
    height: 131px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 0px 0px var(--padding-6xs);
    box-sizing: border-box;
    gap: var(--gap-14xl-5);
  }
  .div31 {
    height: 20px;
    width: 97px;
    position: relative;
    display: inline-block;
    flex-shrink: 0;
    z-index: 2;
  }
  .entrySound {
    height: 21px;
    width: 628px;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-473xl);
  }
  .channelEntry {
    width: 644px;
    height: 25px;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 0px 0px var(--padding-9xs) var(--padding-base);
    box-sizing: border-box;
    transition-property: all;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 150ms;
    cursor: pointer;
  }
  .soundEffectOptions {
    width: 644px;
    height: 24px;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 0px 0px var(--padding-10xs) var(--padding-base);
    box-sizing: border-box;
    transition-property: all;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 150ms;
    cursor: pointer;
  }
  .soundEffects {
    width: 644px;
    height: 175px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-11xl);
  }
  .leaveChannel {
    width: 628px;
    height: 21px;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-473xl);
    transition-property: all;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 150ms;
    cursor: pointer;
  }
  .frame102Open5 {
    width: 628px;
    height: 21px;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-473xl);
    cursor: pointer;
  }
  .accordionContent11 {
    width: 628px;
    display: grid;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-473xl);
    cursor: default;
    grid-template-rows: 0fr;
    transition-property: all;
    transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1);
    transition-duration: 150ms;
  }
  .accordionContent11.accordion__open {
    grid-template-rows: 1fr;
  }
  .accordionContent11.accordion__close {
    grid-template-rows: 0fr;
  }
  .messageNotifications {
    position: absolute;
    top: 0px;
    left: 0px;
    width: 644px;
    height: 395px;
    display: flex;
    flex-direction: column;
    align-items: flex-end;
    justify-content: flex-start;
    gap: var(--gap-15xl);
  }
  .notificationSettings {
    align-self: stretch;
    height: 412px;
    position: relative;
    max-width: 100%;
    font-size: var(--font-size-base);
    font-family: var(--font-abel);
  }
  .notifications {
    width: 660px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-xl);
    max-width: 100%;
  }
  .h34 {
    margin: 0;
    width: 81px;
    flex: 1;
    position: relative;
    font-size: inherit;
    font-weight: 600;
    font-family: inherit;
    display: inline-block;
    z-index: 1;
  }
  .div46 {
    position: relative;
    font-size: var(--font-size-xs);
    font-family: var(--font-abel);
    color: var(--color-darkgray);
    z-index: 1;
  }
  .updatesContent {
    height: 63px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-xl);
  }
  .icon66 {
    height: 409px;
    width: 660px;
    position: relative;
    border-radius: var(--br-3xs);
    display: none;
    max-width: 100%;
  }
  .v10 {
    align-self: stretch;
    position: relative;
    z-index: 2;
  }
  .div47 {
    position: relative;
    display: inline-block;
    min-width: 71px;
    z-index: 2;
  }
  .div48 {
    width: 4px;
    height: 4px;
    position: relative;
    border-radius: 50%;
    background-color: var(--color-white);
    z-index: 2;
  }
  .updateItemFeaturesColumnsR {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    padding: var(--padding-5xs) 0px 0px;
  }
  .div49 {
    position: relative;
    display: inline-block;
    min-width: 85px;
    z-index: 2;
  }
  .updateItemFeaturesColumns {
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-5xs);
  }
  .updateItemFeatures {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-7xs);
    color: var(--color-white);
  }
  .ui {
    position: relative;
    display: inline-block;
    min-width: 68px;
    z-index: 2;
  }
  .div55 {
    position: relative;
    display: inline-block;
    min-width: 57px;
    z-index: 2;
  }
  .div58 {
    position: relative;
    display: inline-block;
    min-width: 127px;
    z-index: 2;
  }
  .updateItemBody {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-3xs);
    font-size: var(--font-size-sm);
    color: var(--color-gray-100);
  }
  .frameParent3 {
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-5xs);
    color: var(--color-white);
  }
  .updateItemContent {
    width: 205px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-23xl);
  }
  .updatesScrollbar {
    align-self: stretch;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-end;
    padding: 0px 0px var(--padding-12xs);
  }
  .updateItemParent {
    align-self: stretch;
    flex: 1;
    border-radius: var(--br-3xs);
    background-color: var(--color-darkslategray-300);
    display: flex;
    flex-direction: row;
    align-items: flex-end;
    justify-content: space-between;
    padding: var(--padding-5xs) var(--padding-9xs) var(--padding-6xs)
      var(--padding-base);
    box-sizing: border-box;
    max-width: 100%;
    gap: var(--gap-xl);
    z-index: 1;
    font-size: var(--font-size-base);
    font-family: var(--font-abel);
  }
  .updatesParent {
    width: 660px;
    height: 489px;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-mid);
    max-width: 100%;
  }
  .h35 {
    margin: 0;
    width: 101px;
    height: 28px;
    position: relative;
    font-size: inherit;
    font-weight: 600;
    font-family: inherit;
    display: inline-block;
    flex-shrink: 0;
    z-index: 1;
  }
  .div64 {
    position: relative;
    font-size: var(--font-size-xs);
    color: var(--color-darkgray);
    display: inline-block;
    min-width: 49px;
    z-index: 1;
  }
  .div65 {
    position: relative;
    z-index: 1;
  }
  .div66 {
    position: relative;
    white-space: nowrap;
    z-index: 1;
  }
  .helpFeedbackContent {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-sm-3);
    font-size: var(--font-size-base);
    font-family: var(--font-abel);
  }
  .helpFeedbackParent {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-xl);
  }
  .div67 {
    position: relative;
    display: inline-block;
    min-width: 49px;
    z-index: 1;
  }
  .helpCenterParent {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-sm);
    font-size: var(--font-size-xs);
    color: var(--color-darkgray);
    font-family: var(--font-abel);
  }
  .backupStatusOptions {
    flex: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: var(--gap-21xl-2);
    max-width: 100%;
  }
  .backupStatus {
    width: 816px;
    display: flex;
    flex-direction: row;
    align-items: flex-start;
    justify-content: flex-start;
    padding: 0px var(--padding-21xl);
    box-sizing: border-box;
    max-width: 100%;
    text-align: left;
    font-size: var(--font-size-xl);
    color: var(--color-white);
    font-family: var(--font-abeezee);
  }

  @media screen and (max-width: 750px) {
    .backupItemsDetails {
      flex-wrap: wrap;
    }

    .userDetails {
      gap: var(--gap-lg);
    }

    .personalBackup {
      gap: var(--gap-xl);
    }

    .backupDetails {
      min-width: 100%;
    }

    .backupOptions {
      gap: var(--gap-xl);
    }

    .backupStatusOptions {
      gap: var(--gap-xl);
    }
  }
  @media screen and (max-width: 450px) {
    .a {
      font-size: var(--font-size-base);
    }

    .backupItems {
      flex-wrap: wrap;
    }

    .userBackup {
      height: auto;
      min-height: 430;
    }

    .h3 {
      font-size: var(--font-size-base);
    }

    .h31 {
      font-size: var(--font-size-base);
    }

    .testButtonContainer {
      flex-wrap: wrap;
    }

    .icon27 {
      width: 100%;
      height: 5px;
    }

    .volumeLevelBars {
      flex-wrap: wrap;
    }

    .inputVolumeControl {
      gap: var(--gap-17xl);
    }

    .labelContainer {
      flex-wrap: wrap;
    }

    .switchContainer {
      height: auto;
      min-height: 39;
    }

    .switchContainer1 {
      height: auto;
      min-height: 38;
    }

    .microphoneBoost {
      flex-wrap: wrap;
    }

    .h32 {
      font-size: var(--font-size-base);
    }

    .h34 {
      font-size: var(--font-size-base);
    }

    .h35 {
      font-size: var(--font-size-base);
    }
  }
</style>
