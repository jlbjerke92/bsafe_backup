import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Shield, Cookie, FileText } from 'lucide-react';

const TermsAndCookies = () => {
  const [heroRef, heroInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  const [contentRef, contentInView] = useInView({
    triggerOnce: true,
    threshold: 0.1,
  });

  return (
    <div className="min-h-screen bg-gradient-to-b from-light to-white">
      {/* Hero Section */}
      <section className="pt-32 pb-16 px-6" ref={heroRef}>
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={heroInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-4xl md:text-6xl font-display font-bold text-dark mb-6">
              Terms of Use & <span className="text-bsafe-600">Cookies</span>
            </h1>
            <p className="text-xl text-dark/70 max-w-3xl mx-auto">
              Please read these terms and conditions carefully before using our service.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-20 px-6 bg-white" ref={contentRef}>
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="block"
          >
            {/* Terms of Use */}
            <div className="mb-16">
              <div className="block">
                <FileText className="h-8 w-8 text-bsafe-600" />
                <h2 className="text-3xl font-bold text-dark">Terms of Use</h2>
              </div>
              
              <div className="space-y-8">
                <div className="space-y-6 block">
                  <h3 className="text-xl font-bold text-dark mb-6 mt-8">Introduction/Registration</h3>
                   
                    <p className="text-gray-700 leading-relaxed mb-4 block">
                      The bSafe Group app (bSafe, the App) is owned and operated by bSafe Group AS, 
                      a company registered in Norway with registered number 915 160 093, with a registered office at Rambergveien 1, 3115 TØNSBERG, Norway (bSafe Group, we, us). By using bSafe, the bSafe App, button, wristband or bSafe solutions via the bSafe Group mobile application or by continuing to store a copy of the bSafe Group mobile application on your smart device or computer after being presented with these Terms, you accept and agree to these Terms in full as currently written and as may be modified by bSafe Group (the Terms) together with the privacy policy accessible in the App (the Privacy Policy). These Terms and the Privacy Policy affect your legal rights and obligations so please read them carefully. If you do not agree to be bound by these Terms and/or the Privacy Policy, do not use the App. If you have any questions, you can contact us at support@getbsafe.com.
                    </p>
                    <p className="text-gray-700 leading-relaxed mb-4 block">
                      We reserve the right to update these Terms from time to time at our discretion. If we do so, the updated version will be effective as soon as it is accessible. You are responsible for regularly reviewing these Terms so that you are aware of any changes to them.
                    </p>
                    <p className="text-gray-700 leading-relaxed mb-4 block">
                      To use the App, you must be at least 18 years of age, legally capable of entering into a contract.
                    </p>
                    <p className="text-gray-700 leading-relaxed mb-4 block">
                      You can register at the App through your Facebook or Google Plus account, or you can register directly. If you register at the App through Facebook or Google Plus, you authorize us to access and use on the App your Facebook or Google Plus account information, including your public profile. You are responsible for maintaining the confidentiality of the password you choose during the registration process, and you are solely responsible for all activities that occur under your account. Please take precautions to protect your password and contact us at support@getbsafe.com if you believe there has been any unauthorized use of your account.
                    </p>
                    <p className="text-gray-700 leading-relaxed mb-4 block">
                      You may only register on the App using your own details, and all information you provide to us on registration must be accurate and complete.
                    </p>
                    <p className="text-gray-700 leading-relaxed block">
                      You must be 13 years of age or older to use bSafe Group AS's app.
                    </p>
                  </div>
                </div>

          <b></b>
              
                  <h3 className="text-xl font-bold text-dark mb-6 mt-8">Service and Software</h3><b></b>
                  <div className="space-y-4 text-dark/70 leading-relaxed">
                    <p className="text-gray-700 leading-relaxed mb-4 block">
                      bSafe Group is a service and software for use in addition to, or as a supplement to, your existing and/or required procedures for personal safety. bSafe Group is not a replacement for any prevention or other procedures to facilitate safe travel generally in the exercise of prudence or otherwise used by you. In other words, we don't want you to rely on bSafe Group and replace any other safety or monitoring procedure/precaution you would normally use if you did not have bSafe Group, because we intend bSafe Group only as an extra or supplemental safety assistance monitoring tool.
                    </p>
                    <p className="text-gray-700 leading-relaxed block">
                      When bSafe Group's mobile application is activated by you, it interacts with hardware on your smart device to show your location, recording audio and video, live streaming, notifications when you are carrying your smart device. If you trigger the alarm, bSafe Group sounds a warning alarm, commences video/audio recording, live streaming, location based services and can initiate a text, phone call, and/or email to one or more emergency contacts pre-selected by you. bSafe Group includes a mobile phone application component and a website, both of which are supported by services. The components or services of bSafe Group are fee-based, which fees may be changed in the sole discretion of bSafe Group, with payment terms clearly presented to you if and when charges apply.
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-dark mb-6 mt-8">License Grant and Use</h3>
                  <p className="text-dark/70 leading-relaxed">
                    If you accept these Terms, you are granted a non-exclusive, non-transferable, revocable and limited license (revocable at any time by bSafe Group, subject to bSafe Group's fulfillment of any current subscription period for which you have paid) to use bSafe Group, but only in accordance with these Terms. The mobile application is licensed to you, not sold or transferred to you, and you agree that you may not use bSafe Group in any way that conflicts with or violates these Terms or other agreements between you and any third-party.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-dark mb-6 mt-8">Privacy and Security Policy</h3>
                  <p className="text-gray-700 leading-relaxed">
                    Please see our{' '}
                    <Link to="/privacy-policy" className="text-bsafe-600 hover:text-bsafe-700 font-medium underline">
                      Privacy & Security Policy
                    </Link>
                    .
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-dark mb-6 mt-8">Termination</h3>
                  <p className="text-dark/70 leading-relaxed">
                    You can terminate your bSafe Group account by sending an email requesting termination to support@getbsafe.com, by including the phrase, "terminate my account," your name, email address and phone number. If you properly request termination, bSafe Group will terminate access to your account and terminate your ability to submit emergency contact information to bSafe Group and bSafe Group will no longer send notifications to your emergency contacts or otherwise. bSafe Group will delete your account information from its storage systems upon termination or as otherwise required by applicable law.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-dark mb-6 mt-8">User Conduct</h3>
                  <div className="space-y-4 text-dark/70 leading-relaxed">
                    <p>You promise NOT to use bSafe Group for any of the following purposes or activities:</p>
                    <ul className="list-disc ml-6 space-y-2">
                      <li>conducting or supporting illegal activity of any type whatsoever;</li>
                      <li>transmitting or storing worms or viruses or any code of a destructive nature;</li>
                      <li>threatening, harassing, abusing, impersonating, injuring or intimidating others;</li>
                      <li>interfering with others' use of bSafe Group, unless such interference is for the purpose of complying with another section of these Terms;</li>
                      <li>delivering spam or collecting information to deliver spam, or sending advertisements;</li>
                      <li>decompiling, disassembling, reverse engineering or otherwise attempting to discover any source code contained on or in bSafe Group;</li>
                      <li>making any modification, adaptation, improvement, enhancement, translation or derivative of bSafe Group;</li>
                      <li>disguising the origin of any content transmitted through bSafe Group or manipulating your presence on bSafe Group;</li>
                      <li>causing the launch of any automated system(s) that access bSafe Group in a manner that sends more request messages to servers of bSafe Group in a given period of time than a human can reasonably produce in the same period by using a conventional on-line web browser;</li>
                      <li>data mining, scraping, crawling, redirecting, or compiling data for any purpose other than one authorized pursuant to these Terms;</li>
                      <li>using any proprietary information or interfaces of bSafe Group or other intellectual property of bSafe Group for any reason not authorized by these Terms.</li>
                    </ul>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-dark mb-6 mt-8">Security Code & Non-Transferability of Account</h3>
                  <p className="text-dark/70 leading-relaxed">
                    In order to use bSafe Group to send messages to emergency contacts, you must establish an account by providing your name and phone number. bSafe Group will then generate a security code to send by SMS addressed to the phone number you provided, which you will need to verify by providing back to bSafe Group. bSafe Group may, at its sole discretion, and without prior notice to any parties, change your security code and provide notice to you of the same. You understand and agree that you are solely responsible for safeguarding all access rights that you have under your security code. Your bSafe Group account/security code is not transferable or assignable.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-dark mb-6 mt-8">Information/Data You Provide and Warranties</h3>
                  <p className="text-dark/70 leading-relaxed">
                    bSafe Group is not responsible for, nor liable for, any mistakes, inaccuracies, defamation, omissions, falsehood, obscenity or otherwise offensive material in any of the information or data provided to bSafe Group by users or other third parties. You warrant and represent that any information/data you provide to bSafe Group is accurate and true to the best of your knowledge. You also understand that bSafe Group does not, and has no obligation to, monitor, pre-screen nor pre-approve information or data, but that bSafe Group shall nonetheless have the right (but not the obligation) in its sole discretion, to refuse, delete or move any information or data that is available via bSafe Group, for any reason, including a violation of any of these Terms. You warrant and represent to bSafe Group that you are not infringing the rights of, or violating the privacy of, others whenever you provide information or data on or through bSafe Group (including, for example, the names, email addresses, phone numbers and user created descriptions for your emergency contacts) and that you are fully authorized to transmit all such information or data to bSafe Group. If bSafe Group becomes aware of a party that repeatedly infringes or violates the rights of others, bSafe Group will terminate the user's account.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-dark mb-6 mt-8">License You Provide to bSafe Group and Other Users</h3>
                  <p className="text-dark/70 leading-relaxed">
                    bSafe Group does not claim ownership of the information or data you provide; however, by providing information or data to bSafe Group, you are granting bSafe Group, and its affiliates, a fully paid-up, perpetual, irrevocable license, to use, store, modify, copy, make derivative works of, make compilations containing, and transmit any such information or data for the purpose of carrying out the services in the Service and Software section above in accordance with these Terms.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-dark mb-6 mt-8">Changes</h3>
                  <p className="text-dark/70 leading-relaxed">
                    bSafe Group reserves the right to change these Terms at any time, for any reason, and without notice, including the right to terminate any or all of the bSafe Group services to You or any other person. Therefore, it is your responsibility to review these Terms from time to time so you will be apprised of any changes.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-dark mb-6 mt-8">Phone Calls, SMS and Automated Emails</h3>
                  <p className="text-dark/70 leading-relaxed">
                    Now, or in the future, bSafe Group may provide a free or fee-based service (at our sole discretion) in which bSafe Group attempts to initiate contact with your listed emergency contacts via phone call, or text message when you fail to deactivate a warning alarm, and when an Internet connection is available on your smart device. You agree to inform your selected emergency contacts before listing them as emergency contacts with bSafe Group, so that your listed emergency contacts consent to being listed. Your emergency contacts may be charged by their phone service carriers for calls placed to them, or text messages sent to them, initiated by bSafe Group. bSafe Group will not charge your emergency contacts, but bSafe Group shall not be responsible for any charges your emergency contacts incur from receiving phone calls or text messages initiated by bSafe Group. In addition, bSafe Group may provide free or fee-based service automated email services (at its sole discretion) in which bSafe Group attempts to send an automated email to your listed emergency contacts if you fail to deactivate a warning alarm, when an Internet connection is available.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-dark mb-6 mt-8">Disclaimers and Limitations on Liability</h3>
                  <div className="space-y-4 text-dark/70 leading-relaxed">
                    <p>
                      bSafe Group IS PROVIDED "AS IS" WITH NO WARRANTIES WHATSOEVER. ALL EXPRESS, IMPLIED, AND STATUTORY WARRANTIES, INCLUDING, WITHOUT LIMITATION, THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT, ARE EXPRESSLY DISCLAIMED. TO THE FULLEST EXTENT PERMITTED BY LAW, bSafe Group DISCLAIMS ANY WARRANTIES FOR THE SECURITY, RELIABILITY, TIMELINESS, AND PERFORMANCE OF bSafe Group. bSafe Group SIMILARLY DISCLAIMS, TO THE FULLEST EXTENT PERMITTED BY LAW, ANY WARRANTIES FOR ANY INFORMATION OR ADVICE OBTAINED THROUGH bSafe Group. YOU UNDERSTAND AND AGREE THAT ANY INFORMATION OBTAINED THROUGH THE USE OF bSafe Group, AND ANY DOWNLOAD OF bSafe Group SOFTWARE, IS AT YOUR OWN DISCRETION AND RISK AND THAT YOU WILL BE SOLELY RESPONSIBLE FOR ANY DAMAGES TO YOUR SMART DEVICE OR LOSS OF DATA THAT MAY RESULT FROM THE DOWNLOAD OF SUCH MATERIAL.
                    </p>
                    <p>
                      UNDER NO CIRCUMSTANCES SHALL bSafe Group BE LIABLE TO ANY USER ON ACCOUNT OF THAT USER'S USE OR MISUSE OR RELIANCE ON bSafe Group. SUCH LIMITATION OF LIABILITY SHALL APPLY TO PREVENT RECOVERY OF DIRECT, INDIRECT, INCIDENTAL, CONSEQUENTIAL, SPECIAL, EXEMPLARY, AND PUNITIVE DAMAGES (EVEN IF bSafe Group HAS BEEN ADVISED OF THE POSSIBILITY OF SUCH DAMAGES). SUCH LIMITATION OF LIABILITY SHALL APPLY WHETHER THE DAMAGES ARISE FROM USE OR MISUSE OR RELIANCE ON bSafe Group, FROM INABILITY TO USE bSafe Group, OR FROM THE INTERRUPTION, SUSPENSION, OR TERMINATION OF bSafe Group, OR BY REASON OF ANY INFORMATION OR ADVICE RECEIVED THROUGH bSafe Group. THE FOREGOING DISCLAIMERS, WAIVERS AND LIMITATIONS SHALL APPLY NOTWITHSTANDING ANY FAILURE OF ESSENTIAL PURPOSE OF ANY LIMITED REMEDY.
                    </p>
                    <p>
                      YOU SPECIFICALLY ACKNOWLEDGE AND AGREE THAT YOU HAVE BEEN INFORMED NOT TO RELY ON bSafe Group AS A SAFETY MONITOR OR A MONITORING MEANS IN ANY WAY, AND THAT YOU SHOULD CONTINUE TO USE ALL MONITORING MEANS AND EMPLOY ALL SAFETY CONSIDERATIONS YOU WOULD USE IF bSafe Group WAS NOT AVAILABLE, AND THAT THE RISK OF HARM OR DAMAGE FROM YOUR RELIANCE ON bSafe Group RESTS ENTIRELY WITH YOU.
                    </p>
                    <p>
                      If bSafe Group is deemed liable to you directly or indirectly in relation to the App, that liability (howsoever arising) shall be limited to the greater of the sums paid by you to use the App during the 6 months preceding the act upon which any liability is based or US$100.00. This provision shall be interpreted and applied in the broadest possible manner by applicable law.
                    </p>
                    <p>
                      bSafe Group software and services are controlled and offered by bSafe Group from its facilities in NORWAY. bSafe Group makes no representations that its software or services are appropriate or available for use in other locations outside NORWAY. Those who access or use bSafe Group from other jurisdictions do so at their own volition and are responsible for compliance with local law.
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-dark mb-6 mt-8">Advertisements</h3>
                  <p className="text-dark/70 leading-relaxed">
                    Now, or in the future, bSafe Group may display advertisements from third-parties. If you choose to click on a link from a third party advertisement or otherwise visit the third party site, the third party may use cookies or other technologies to collect information when you are visiting their sites. The information advertisers or other third parties collect is governed by their individual privacy policies, not by bSafe Group's privacy policy. Also, although bSafe Group will not directly provide your personally identifying information to advertisers, third party advertisers on bSafe Group may analyze information regarding how particular individuals use bSafe Group and any public information on bSafe Group to target advertising toward individual users.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-dark mb-6 mt-8">Governing Law</h3>
                  <p className="text-dark/70 leading-relaxed">
                    All legal issues arising from or related to the use of bSafe Group shall be governed by and interpreted under the laws of the Kingdom of Norway. By using bSafe Group and agreeing to these Terms, you agree/consent to the exclusive personal jurisdiction and venue in the City Courts of Oslo, Norway, with respect to any and all disputes arising out of or relating to this Agreement or your use of bSafe Group.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-dark mb-6 mt-8">Indemnification</h3>
                  <p className="text-dark/70 leading-relaxed">
                    You agree upon demand to defend and indemnify bSafe Group harmless from and against all third party claims and all liabilities, assessments, losses, costs or damages resulting from or arising out of (i) your breach of the Terms, (ii) your infringement or violation of any rights of a third party, and (iii) misuse of bSafe Group by a third party where such misuse was made available by your failure to take reasonable measures to protect your account from misuse.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-dark mb-6 mt-8">User Content</h3>
                  <p className="text-dark/70 leading-relaxed">
                    You may provide content to the App (User Content). You agree that we can use User Content for any other purposes, and combine User Content with other content for use within the App and otherwise. We do not have to attribute User Content to the user who first provided that User Content. User Content must comply with all applicable laws and regulations. We are not responsible and accept no liability for User Content including any User Content that contains incorrect information. We accept no obligation to screen, edit, monitor or confirm the accuracy of any User Content.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-dark mb-6 mt-8">bSafe Group Content</h3>
                  <p className="text-dark/70 leading-relaxed">
                    The copyright in all material contained in the App including all information, data, text, images, and all source code and other software is owned by or licensed to bSafe Group (Our Content). All rights are reserved. You can view, print or download extracts of the Content for your own use but you cannot otherwise copy, edit, vary, reproduce, publish, display, distribute, store, transmit, commercially exploit, disseminate in any form whatsoever or use Our Content without our permission. The bSafe Group™ bSafe, neverwalkalone, getbsafe, bipper trademark(s) are owned by bSafe Group AS.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-dark mb-6 mt-8">Third Party Content</h3>
                  <p className="text-dark/70 leading-relaxed">
                    The App may contain links to websites or apps operated by third parties. We do not have any influence or control over any such third party websites or apps and we are not responsible for and do not endorse any third party websites or apps or their availability or content. We accept no responsibility for advertisements contained within the App. If you agree to purchase goods and/or services from any third party who advertises in the App, you do so at your own risk. The advertiser, and not bSafe Group, is responsible for such goods and/or services and if you have any questions or complaints in relation to them, you should contact the advertiser.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-dark mb-6 mt-8">Availability</h3>
                  <div className="space-y-4 text-dark/70 leading-relaxed">
                    <p>
                      We will use reasonable efforts to make the App available to you at all times. However, there may be occasions when access to the App may be interrupted, including for scheduled maintenance or upgrades, for emergency repairs, or due to failure of telecommunications links and/or equipment. In addition, you acknowledge that the Internet may be subject to breaches of security and that the submission of content and interactions with other users may not be secure. Accordingly, uninterrupted access to the App is not warranted or guaranteed.
                    </p>
                    <p>
                      We reserve the right to remove any content or features from the App for any reason, without prior notice and/or to suspend or cease providing any services relating to the App without notice and shall have no liability or responsibility to you in any manner whatsoever in such circumstances.
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-dark mb-6 mt-8">Termination</h3>
                  <div className="space-y-4 text-dark/70 leading-relaxed">
                    <p>
                      We may suspend or delete your account if (a) you have breached any provision of these Terms; (b) we cannot verify or authenticate any information you provide to us; and/or (c) we determine that your conduct could damage our reputation. If we delete your account, you may not re-register under a different name and you acknowledge that your User Content may be deleted.
                    </p>
                    <p>
                      You may terminate your account at any time by deleting the App, or by contacting us at support@getbsafe.com
                    </p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-dark mb-6 mt-8">Additional Terms for Users who download the App from the Apple iTunes App Store</h3>
                  <div className="space-y-4 text-dark/70 leading-relaxed">
                    <p>We both acknowledge that these Terms are concluded between you and us only, and not with Apple, and therefore, we, not Apple, are solely responsible for the App and the content thereof.</p>
                    <p>The license granted to you for the App is limited to a non-transferable license to use the App on an iPhone, iPad or iPod touch that you own or control and as permitted by the Usage Rules set forth in the App Store Terms and Conditions.</p>
                    <p>We, not Apple, are solely responsible for providing any maintenance and support services with respect to the App, as specified in this Agreement. We both acknowledge that Apple has no obligation whatsoever to furnish any maintenance and support services with respect to the App.</p>
                    <p>We are solely responsible for any product warranties, whether express or implied by law, to the extent not effectively disclaimed in these Terms. In the event of any failure of the App to conform to any applicable warranty, you may notify Apple, and Apple will refund the purchase price (if any) for the App to you. To the maximum extent permitted by law, Apple will have no other warranty obligation whatsoever with respect to the App, and any other claims, losses, liabilities, damages, costs or expenses attributable to any failure to conform to any warranty will be our sole responsibility.</p>
                    <p>We both acknowledge that we, not Apple, are responsible for addressing any claims by you or any third-party relating to the App or your use or possession of the App, including, but not limited to (a) product liability claims; (b) any claim that the App fails to conform to any applicable legal or regulatory requirement; and (c) claims arising under consumer protection or similar legislation.</p>
                    <p>We both acknowledge that, in the event of any third-party claim that the App or your possession and use of the App infringes that third-party's intellectual property rights, we, not Apple, will be solely responsible for the investigation, defense, settlement and discharge of any such intellectual property infringement claim.</p>
                    <p>You represent and warrant that (a) you are not located in a country that is subject to a U.S. Government embargo, or that has been designated by the U.S. Government as a "terrorist supporting" country; and (b) you are not listed on any U.S. Government list of prohibited or restricted parties.</p>
                    <p>We both acknowledge and agree that Apple, and Apple's subsidiaries, are third-party beneficiaries of this Agreement, and that, upon acceptance of these Terms, Apple will have the right (and will be deemed to have accepted the right) to enforce these Terms against you as a third-party beneficiary thereof.</p>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-dark mb-6 mt-8">Entire Agreement</h3>
                  <p className="text-dark/70 leading-relaxed">
                    These Terms constitute the entire agreement between you and bSafe Group with respect to bSafe Group and supersede any other agreements between you and bSafe Group with respect to bSafe Group.
                  </p>
                </div>
            
            

            {/* Cookies Policy */}
            <div className="mb-16">
              <div className="flex items-center gap-3 mb-8">
                <Cookie className="h-8 w-8 text-bsafe-600" />
                <h2 className="text-3xl font-bold text-dark">Cookies Policy</h2>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-dark mb-6 mt-8">What Are Cookies</h3>
                  <p className="text-dark/70 leading-relaxed">
                    Cookies are small text files that are placed on your computer or mobile device when you visit our website. They are widely used to make websites work more efficiently and provide information to website owners.
                  </p>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-dark mb-6 mt-8">How We Use Cookies</h3>
                  <div className="space-y-4 text-dark/70 leading-relaxed">
                    <p>We use cookies for several purposes:</p>
                    <ul className="list-disc ml-6 space-y-2">
                      <li>Essential cookies: Required for the website to function properly</li>
                      <li>Analytics cookies: Help us understand how visitors use our website</li>
                      <li>Functional cookies: Remember your preferences and settings</li>
                      <li>Marketing cookies: Used to deliver relevant advertisements</li>
                    </ul>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-dark mb-6 mt-8">Managing Cookies</h3>
                  <p className="text-dark/70 leading-relaxed">
                    You can control and manage cookies through your browser settings. Please note that removing or blocking cookies may impact your user experience and parts of our website may no longer be fully accessible.
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Section */}
            <div className="bg-bsafe-50 rounded-xl p-8">
              <h3 className="text-xl font-bold text-dark mb-6">Questions About These Terms?</h3>
              <p className="text-dark/70 leading-relaxed">
                If you have any questions about these Terms of Use or our Cookies Policy, please contact us at{' '}
                <a href="mailto:support@getbsafe.com" className="text-bsafe-600 hover:text-bsafe-700 font-medium">
                  support@getbsafe.com
                </a>
              </p>
              <p className="text-dark/60 text-sm mt-4">
                Last updated: {new Date().toLocaleDateString()}
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default TermsAndCookies;